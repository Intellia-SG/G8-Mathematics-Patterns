import React, { useState } from 'react';
import { X, Sparkles } from 'lucide-react';
import { RULE_PRESETS, evaluateRuleById } from '../../utils/mathPatterns.js';
import ByteMascot from '../shared/ByteMascot.jsx';
import { playSFX } from '../../utils/audio.js';

export default function RuleWorkbenchModal({ open, onClose, onUseWorkbench }) {
  const [ruleId, setRuleId] = useState('3n+2');
  const [nVal, setNVal] = useState(5);

  if (!open) return null;

  const activeRule = RULE_PRESETS.find((r) => r.id === ruleId) || RULE_PRESETS[0];
  const outputValue = evaluateRuleById(ruleId, nVal);
  const firstSix = [1, 2, 3, 4, 5, 6].map((k) => ({ n: k, val: evaluateRuleById(ruleId, k) }));

  const handlePickRule = (id) => {
    playSFX('click');
    setRuleId(id);
    if (onUseWorkbench) onUseWorkbench();
  };

  return (
    <div className="playground-modal-backdrop" role="dialog" aria-modal="true" aria-label="Pattern Rule Calculator">
      <div className="playground-modal-card">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 16,
            gap: 12,
          }}
        >
          <div>
            <span className="phase-tag">MATHEMATICAL RULE CALCULATOR</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginTop: 4 }}>
              Position-to-Term Rule Explorer
            </h2>
          </div>
          <button type="button" className="btn-secondary" onClick={onClose} style={{ padding: '8px 14px' }}>
            <X size={18} /> Close
          </button>
        </div>

        <div className="glossy-panel" style={{ padding: 14, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
          <ByteMascot expression="explaining" size={54} />
          <div style={{ fontSize: '0.94rem', color: '#f8fafc', fontWeight: 700 }}>
            Pick any algebraic pattern rule and slide position <strong style={{ color: '#fde047' }}>n</strong> to compute the exact term value immediately!
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
          {RULE_PRESETS.map((r) => (
            <button
              key={r.id}
              type="button"
              className={`sim-gloss-chip ${ruleId === r.id ? 'active' : ''}`}
              onClick={() => handlePickRule(r.id)}
            >
              {r.label}
            </button>
          ))}
        </div>

        <div className="split-grid-2" style={{ gap: 16, alignItems: 'stretch' }}>
          <div className="glossy-panel-cyan" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ fontWeight: 800, color: '#38bdf8', fontSize: '0.88rem' }}>
              STEP-BY-STEP SUBSTITUTION
            </div>
            <label style={{ display: 'flex', alignItems: 'center', gap: 12, fontWeight: 800, color: '#fde047' }}>
              <span>Position n = {nVal}</span>
              <input
                type="range"
                min={1}
                max={20}
                value={nVal}
                onChange={(e) => {
                  setNVal(Number(e.target.value));
                  if (onUseWorkbench) onUseWorkbench();
                }}
              />
            </label>
            <div style={{ fontSize: '0.92rem', color: '#e2e8f0' }}>{activeRule.description}</div>
            <div
              style={{
                padding: '14px 16px',
                borderRadius: 14,
                background: '#0b112c',
                border: '1.5px solid #fbbf24',
                fontFamily: 'var(--font-code)',
                fontSize: '1.08rem',
                fontWeight: 800,
                color: '#fde047',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <span>{activeRule.stepsText(nVal)}</span>
              <Sparkles size={18} />
            </div>
            <div style={{ fontSize: '0.86rem', color: '#86efac', fontWeight: 800 }}>
              Term #{nVal} = {outputValue}
            </div>
          </div>

          <div className="glossy-panel" style={{ padding: 18 }}>
            <div style={{ fontWeight: 800, color: '#fbbf24', fontSize: '0.88rem', marginBottom: 12 }}>
              FIRST 6 TERMS TABLE ({activeRule.label})
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {firstSix.map((item) => (
                <div
                  key={item.n}
                  style={{
                    padding: '10px 8px',
                    borderRadius: 12,
                    background: item.n === nVal ? 'rgba(250, 204, 21, 0.22)' : 'rgba(13, 10, 46, 0.72)',
                    border: item.n === nVal ? '1.5px solid #facc15' : '1px solid rgba(255,255,255,0.14)',
                    textAlign: 'center',
                    fontFamily: 'var(--font-code)',
                  }}
                >
                  <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>n = {item.n}</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#ffffff' }}>{item.val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

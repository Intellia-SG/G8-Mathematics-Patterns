import React, { useEffect, useState } from 'react';
import { ArrowRight, Play, RotateCcw, StepForward, Volume2 } from 'lucide-react';
import { SIMULATE_TOOLS } from '../../data/patternContent.js';
import {
  RULE_PRESETS,
  generateArithmeticSequence,
  generateSquareNumbers,
  generateTriangularNumbers,
  getGrowingShapeCount,
} from '../../utils/mathPatterns.js';
import { speakByteLine } from '../../utils/narration.js';
import { playSFX, stopNarration, unlockAudio } from '../../utils/audio.js';

const GEOMETRIC_PATTERNS = [
  {
    id: 'rotate-arrow',
    label: 'Clockwise Arrow Rotation',
    items: ['↑', '→', '↓', '←', '↑', '→'],
    nextAnswer: '↓',
    choices: ['↓', '←', '↑'],
    ruleText: 'Rotates 90° clockwise each step (repeats every 4 steps).',
  },
  {
    id: 'polygon-cycle',
    label: 'Repeating Polygon Cycle',
    items: ['▲', '■', '⬟', '▲', '■', '⬟'],
    nextAnswer: '▲',
    choices: ['▲', '■', '⬟'],
    ruleText: 'Repeats the 3-shape cycle: Triangle → Square → Pentagon.',
  },
  {
    id: 'ring-growth',
    label: 'Growing Concentric Rings',
    items: ['1 ring', '2 rings', '3 rings', '4 rings', '5 rings'],
    nextAnswer: '6 rings',
    choices: ['5 rings', '6 rings', '8 rings'],
    ruleText: 'Each stage adds 1 outer ring around the center (+1 each step).',
  },
];

export default function SimulatePhase({
  visitedLabs = [],
  onVisitLab,
  onCompleteSimulate,
  audioEnabled = true,
}) {
  const [toolIdx, setToolIdx] = useState(0);

  // Tool A: Number Sequence Explorer
  const [startTerm, setStartTerm] = useState(3);
  const [commonDiff, setCommonDiff] = useState(4);
  const [seqLength, setSeqLength] = useState(6);

  // Tool B: Growing Shape Builder
  const [shapeType, setShapeType] = useState('l-shape');
  const [shapeStage, setShapeStage] = useState(3);

  // Tool C: Square & Triangular Number Lab
  const [numberKind, setNumberKind] = useState('square'); // 'square' | 'triangle'
  const [numStage, setNumStage] = useState(4);

  // Tool D: Pattern Rule Machine
  const [ruleId, setRuleId] = useState('3n+2');
  const [machineN, setMachineN] = useState(5);

  // Tool E: Geometric Pattern Explorer
  const [geoIdx, setGeoIdx] = useState(0);
  const [geoPick, setGeoPick] = useState(null);

  const tool = SIMULATE_TOOLS[toolIdx];

  useEffect(() => {
    onVisitLab(tool.id);
    if (audioEnabled) {
      speakByteLine(tool.voiceIntro, 'explaining', true);
    } else {
      stopNarration();
    }
    return () => stopNarration();
  }, [tool.id, audioEnabled, tool.voiceIntro]);

  const seqTerms = generateArithmeticSequence(startTerm, commonDiff, seqLength);
  const seqFormulaOffset = startTerm - commonDiff;
  const seqRuleString =
    seqFormulaOffset === 0
      ? `${commonDiff}n`
      : seqFormulaOffset > 0
      ? `${commonDiff}n + ${seqFormulaOffset}`
      : `${commonDiff}n - ${Math.abs(seqFormulaOffset)}`;

  const activeRule = RULE_PRESETS.find((r) => r.id === ruleId) || RULE_PRESETS[0];
  const machineOutput = activeRule.evaluate(machineN);
  const geoItem = GEOMETRIC_PATTERNS[geoIdx];

  const sqArr = generateSquareNumbers(numStage);
  const triArr = generateTriangularNumbers(numStage);

  return (
    <div className="main-stage">
      <div className="phase-container">
        <div className="glass-card phase-card">
          <div className="phase-band phase-band--simulate" />

          <div className="phase-header">
            <div>
              <span className="phase-tag">PHASE 3 — SIMULATE · INTERACTIVE MATH PATTERN LAB</span>
              <h2>Explore Mathematical Sequences, Shapes &amp; Rules</h2>
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="listen-pill-btn"
                onClick={() => {
                  unlockAudio();
                  speakByteLine(tool.voiceIntro, 'explaining', true);
                }}
              >
                <Volume2 size={15} /> Hear Lab Voice
              </button>
              <span className="sim-gloss-chip active">
                Explored: {visitedLabs.length} / {SIMULATE_TOOLS.length}
              </span>
            </div>
          </div>

          {/* 5 Interactive Math Tools */}
          <div className="sim-station-tabs-grid">
            {SIMULATE_TOOLS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`sim-station-tab ${idx === toolIdx ? 'active' : ''}`}
                onClick={() => {
                  playSFX('click');
                  setToolIdx(idx);
                }}
              >
                <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
                <span style={{ flex: 1, fontSize: '0.88rem', fontWeight: 800, color: '#ffffff' }}>{item.title}</span>
                {visitedLabs.includes(item.id) && <span style={{ color: '#4ade80' }}>✓</span>}
              </button>
            ))}
          </div>

          {/* TOOL A: Number Sequence Explorer */}
          {tool.id === 'sequence-explorer' && (
            <div className="split-grid-2" style={{ alignItems: 'start' }}>
              <div className="glossy-panel" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', color: '#fde047' }}>
                    Sequence Controls
                  </span>
                  <button
                    type="button"
                    className="btn-secondary"
                    style={{ minHeight: 34, padding: '4px 12px', fontSize: '0.82rem' }}
                    onClick={() => {
                      playSFX('click');
                      setStartTerm(3);
                      setCommonDiff(4);
                      setSeqLength(6);
                    }}
                  >
                    <RotateCcw size={13} /> Reset
                  </button>
                </div>

                <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontWeight: 800, color: '#bae6fd' }}>
                  <span>Starting Number (Term 1): {startTerm}</span>
                  <input type="range" min={-5} max={20} value={startTerm} onChange={(e) => setStartTerm(Number(e.target.value))} />
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontWeight: 800, color: '#86efac' }}>
                  <span>Common Difference (Jump per step): {commonDiff >= 0 ? `+${commonDiff}` : commonDiff}</span>
                  <input type="range" min={-6} max={12} value={commonDiff} onChange={(e) => setCommonDiff(Number(e.target.value))} />
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontWeight: 800, color: '#fde047' }}>
                  <span>Number of Terms Shown: {seqLength}</span>
                  <input type="range" min={4} max={8} value={seqLength} onChange={(e) => setSeqLength(Number(e.target.value))} />
                </label>

                <div className="glossy-panel-cyan" style={{ padding: 14 }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 900, color: '#38bdf8' }}>PATTERN RULE FORMULA</div>
                  <div style={{ fontFamily: 'var(--font-code)', fontSize: '1.12rem', fontWeight: 900, color: '#ffffff', marginTop: 4 }}>
                    nth term = {seqRuleString}
                  </div>
                  <div style={{ fontSize: '0.84rem', color: '#cbd5e1', marginTop: 4 }}>
                    {commonDiff > 0
                      ? `Increasing sequence: adds +${commonDiff} at every jump.`
                      : commonDiff < 0
                      ? `Decreasing sequence: subtracts ${Math.abs(commonDiff)} at every jump.`
                      : 'Constant sequence: difference is 0.'}
                  </div>
                </div>
              </div>

              <div className="glossy-panel" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ fontWeight: 800, color: '#fde047', fontSize: '0.92rem' }}>
                  VISUAL TERM-TO-TERM JUMP TRACK
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                  {seqTerms.map((val, idx) => (
                    <React.Fragment key={idx}>
                      <div
                        className="cell-pop"
                        style={{
                          minWidth: 56,
                          padding: '10px 12px',
                          borderRadius: 14,
                          background: '#0b112c',
                          border: '2px solid #38bdf8',
                          textAlign: 'center',
                        }}
                      >
                        <div style={{ fontSize: '0.7rem', color: '#94a3b8', fontFamily: 'var(--font-code)' }}>n={idx + 1}</div>
                        <div style={{ fontSize: '1.22rem', fontWeight: 900, color: '#ffffff', fontFamily: 'var(--font-code)' }}>{val}</div>
                      </div>
                      {idx < seqTerms.length - 1 && (
                        <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.82rem', fontWeight: 900, color: commonDiff >= 0 ? '#4ade80' : '#f472b6' }}>
                          {commonDiff >= 0 ? `+${commonDiff}` : commonDiff} →
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {/* Step Height Bar Graph */}
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 120, padding: '12px 10px 4px', background: 'rgba(11,17,44,0.7)', borderRadius: 14 }}>
                  {seqTerms.map((val, idx) => {
                    const maxAbs = Math.max(10, ...seqTerms.map((t) => Math.abs(t)));
                    const h = Math.max(14, Math.round((Math.abs(val) / maxAbs) * 90));
                    return (
                      <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                        <div
                          style={{
                            width: '100%',
                            height: h,
                            borderRadius: '8px 8px 3px 3px',
                            background: val >= 0 ? 'linear-gradient(180deg, #fde047, #f59e0b)' : 'linear-gradient(180deg, #f472b6, #db2777)',
                            transition: 'height 0.25s ease',
                          }}
                        />
                        <span style={{ fontSize: '0.72rem', color: '#cbd5e1', fontFamily: 'var(--font-code)' }}>{val}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TOOL B: Growing Shape Builder */}
          {tool.id === 'growing-shapes' && (
            <div className="split-grid-2" style={{ alignItems: 'start' }}>
              <div className="glossy-panel" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {[
                    { id: 'l-shape', label: 'L-Shape Tiles (+2)' },
                    { id: 'plus-cross', label: 'Plus Cross (+4)' },
                    { id: 'border-frame', label: 'Square Ring (+4)' },
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`sim-gloss-chip ${shapeType === s.id ? 'active' : ''}`}
                      onClick={() => {
                        playSFX('click');
                        setShapeType(s.id);
                      }}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 800, color: '#fde047' }}>Stage = {shapeStage}</span>
                  <button
                    type="button"
                    className="btn-secondary"
                    style={{ minHeight: 36, padding: '5px 12px' }}
                    onClick={() => {
                      playSFX('click');
                      setShapeStage(1);
                    }}
                  >
                    <RotateCcw size={14} /> Reset
                  </button>
                  <button
                    type="button"
                    className="btn-run"
                    onClick={() => {
                      playSFX('run');
                      setShapeStage((s) => (s >= 5 ? 1 : s + 1));
                    }}
                  >
                    <StepForward size={14} /> Next Stage
                  </button>
                </div>

                <div className="glossy-panel-cyan" style={{ padding: 14 }}>
                  <div style={{ fontWeight: 900, color: '#38bdf8', fontSize: '0.84rem' }}>STAGE COUNTS TABLE</div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
                    {[1, 2, 3, 4, 5].map((st) => (
                      <div
                        key={st}
                        style={{
                          padding: '8px 12px',
                          borderRadius: 12,
                          background: st === shapeStage ? '#facc15' : '#0b112c',
                          color: st === shapeStage ? '#0c0424' : '#ffffff',
                          fontFamily: 'var(--font-code)',
                          fontWeight: 900,
                          fontSize: '0.88rem',
                        }}
                      >
                        S{st}: {getGrowingShapeCount(shapeType, st)}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Visual Tile Stage Canvas */}
              <div
                style={{
                  borderRadius: 20,
                  padding: 18,
                  background: '#f8fafc',
                  border: '2px solid rgba(255,255,255,0.65)',
                  color: '#1e1b4b',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <div style={{ fontWeight: 900, color: '#4338ca' }}>
                  Stage {shapeStage} Visual Grid ({getGrowingShapeCount(shapeType, shapeStage)} objects)
                </div>

                {shapeType === 'l-shape' && (
                  <div style={{ display: 'grid', gridTemplateColumns: `repeat(${shapeStage}, 28px)`, gap: 5 }}>
                    {Array.from({ length: shapeStage * shapeStage }).map((_, idx) => {
                      const r = Math.floor(idx / shapeStage);
                      const c = idx % shapeStage;
                      const isBottomOrLeft = r === shapeStage - 1 || c === 0;
                      const isNew = (r === 0 && c === 0) || (r === shapeStage - 1 && c === shapeStage - 1);
                      return (
                        <div
                          key={idx}
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: 7,
                            visibility: isBottomOrLeft ? 'visible' : 'hidden',
                            background: isNew && shapeStage > 1 ? '#f59e0b' : '#4f46e5',
                            border: '2px solid #ffffff',
                            boxShadow: '0 3px 6px rgba(0,0,0,0.15)',
                          }}
                        />
                      );
                    })}
                  </div>
                )}

                {shapeType === 'plus-cross' && (
                  <div style={{ display: 'grid', gridTemplateColumns: `repeat(${2 * shapeStage - 1}, 24px)`, gap: 4 }}>
                    {Array.from({ length: (2 * shapeStage - 1) ** 2 }).map((_, idx) => {
                      const side = 2 * shapeStage - 1;
                      const mid = shapeStage - 1;
                      const r = Math.floor(idx / side);
                      const c = idx % side;
                      const onArm = r === mid || c === mid;
                      const isTip = onArm && shapeStage > 1 && (r === 0 || r === side - 1 || c === 0 || c === side - 1);
                      return (
                        <div
                          key={idx}
                          style={{
                            width: 24,
                            height: 24,
                            borderRadius: '50%',
                            visibility: onArm ? 'visible' : 'hidden',
                            background: isTip ? '#f59e0b' : '#10b981',
                            border: '2px solid #ffffff',
                          }}
                        />
                      );
                    })}
                  </div>
                )}

                {shapeType === 'border-frame' && (
                  <div style={{ display: 'grid', gridTemplateColumns: `repeat(${shapeStage}, 28px)`, gap: 4 }}>
                    {Array.from({ length: shapeStage * shapeStage }).map((_, idx) => {
                      const r = Math.floor(idx / shapeStage);
                      const c = idx % shapeStage;
                      const onEdge = r === 0 || r === shapeStage - 1 || c === 0 || c === shapeStage - 1;
                      return (
                        <div
                          key={idx}
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: 6,
                            visibility: onEdge ? 'visible' : 'hidden',
                            background: '#0ea5e9',
                            border: '2px solid #ffffff',
                          }}
                        />
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TOOL C: Square & Triangular Number Lab */}
          {tool.id === 'square-triangular' && (
            <div className="split-grid-2" style={{ alignItems: 'start' }}>
              <div className="glossy-panel" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className={`sim-gloss-chip ${numberKind === 'square' ? 'active' : ''}`}
                    onClick={() => {
                      playSFX('click');
                      setNumberKind('square');
                    }}
                  >
                    ⬛ Square Numbers (n²)
                  </button>
                  <button
                    type="button"
                    className={`sim-gloss-chip ${numberKind === 'triangle' ? 'active' : ''}`}
                    onClick={() => {
                      playSFX('click');
                      setNumberKind('triangle');
                    }}
                  >
                    🔺 Triangular Numbers
                  </button>
                </div>

                <label style={{ display: 'flex', alignItems: 'center', gap: 12, fontWeight: 800, color: '#fde047' }}>
                  <span>Stage n = {numStage}</span>
                  <input type="range" min={1} max={6} value={numStage} onChange={(e) => setNumStage(Number(e.target.value))} />
                  <button
                    type="button"
                    className="btn-run"
                    onClick={() => {
                      playSFX('run');
                      setNumStage((s) => (s >= 6 ? 1 : s + 1));
                    }}
                  >
                    <Play size={14} /> Add Layer
                  </button>
                </label>

                <div className="glossy-panel-cyan" style={{ padding: 14 }}>
                  <div style={{ fontWeight: 900, color: '#38bdf8', fontSize: '0.84rem' }}>
                    {numberKind === 'square' ? 'SQUARE SEQUENCE: 1, 4, 9, 16, 25, 36' : 'TRIANGULAR SEQUENCE: 1, 3, 6, 10, 15, 21'}
                  </div>
                  <p style={{ margin: '6px 0 0', color: '#f8fafc', fontSize: '0.94rem', lineHeight: 1.5 }}>
                    {numberKind === 'square'
                      ? `Stage ${numStage} builds a ${numStage} × ${numStage} grid (${numStage * numStage} dots). The golden border shows the +${2 * numStage - 1} newly added dots!`
                      : `Stage ${numStage} stacks rows 1 + ... + ${numStage} = ${(numStage * (numStage + 1)) / 2} dots. The golden bottom row adds +${numStage} dots!`}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {(numberKind === 'square' ? sqArr : triArr).map((val, idx) => (
                    <span key={idx} className="feature-tag-pill" style={{ fontSize: '0.86rem' }}>
                      n={idx + 1}: {val}
                    </span>
                  ))}
                </div>
              </div>

              <div
                style={{
                  borderRadius: 20,
                  padding: 18,
                  background: '#f8fafc',
                  color: '#1e1b4b',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <div style={{ fontWeight: 900, color: '#312e81' }}>
                  {numberKind === 'square'
                    ? `${numStage}² = ${numStage * numStage} Square Dots`
                    : `T(${numStage}) = ${(numStage * (numStage + 1)) / 2} Triangular Dots`}
                </div>

                {numberKind === 'square' ? (
                  <div style={{ display: 'grid', gridTemplateColumns: `repeat(${numStage}, 26px)`, gap: 5 }}>
                    {Array.from({ length: numStage * numStage }).map((_, idx) => {
                      const r = Math.floor(idx / numStage);
                      const c = idx % numStage;
                      const isNewLayer = numStage > 1 && (r === numStage - 1 || c === numStage - 1);
                      return (
                        <div
                          key={idx}
                          className="cell-pop"
                          style={{
                            width: 26,
                            height: 26,
                            borderRadius: 7,
                            background: isNewLayer ? '#f59e0b' : '#4f46e5',
                            border: '2px solid #ffffff',
                          }}
                        />
                      );
                    })}
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                    {Array.from({ length: numStage }).map((_, rIdx) => {
                      const isLastRow = numStage > 1 && rIdx === numStage - 1;
                      return (
                        <div key={rIdx} style={{ display: 'flex', gap: 6 }}>
                          {Array.from({ length: rIdx + 1 }).map((__, cIdx) => (
                            <div
                              key={cIdx}
                              className="cell-pop"
                              style={{
                                width: 24,
                                height: 24,
                                borderRadius: '50%',
                                background: isLastRow ? '#f59e0b' : '#10b981',
                                border: '2px solid #ffffff',
                              }}
                            />
                          ))}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TOOL D: Pattern Rule Machine */}
          {tool.id === 'rule-machine' && (
            <div className="split-grid-2" style={{ alignItems: 'start' }}>
              <div className="glossy-panel" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {RULE_PRESETS.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      className={`sim-gloss-chip ${ruleId === r.id ? 'active' : ''}`}
                      onClick={() => {
                        playSFX('click');
                        setRuleId(r.id);
                      }}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>

                <label style={{ display: 'flex', alignItems: 'center', gap: 12, fontWeight: 800, color: '#fde047' }}>
                  <span>Input Position n = {machineN}</span>
                  <input type="range" min={1} max={15} value={machineN} onChange={(e) => setMachineN(Number(e.target.value))} />
                </label>

                {/* Animated Input -> Rule -> Output Card */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr auto 1.2fr auto 1fr',
                    alignItems: 'center',
                    gap: 8,
                    padding: 14,
                    borderRadius: 16,
                    background: '#0b112c',
                    border: '2px solid #38bdf8',
                    textAlign: 'center',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>INPUT n</div>
                    <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#38bdf8' }}>{machineN}</div>
                  </div>
                  <span style={{ color: '#fde047', fontWeight: 900 }}>→</span>
                  <div style={{ padding: '8px', borderRadius: 12, background: 'rgba(250,204,21,0.16)', border: '1px solid #facc15' }}>
                    <div style={{ fontSize: '0.72rem', color: '#fde047' }}>RULE</div>
                    <div style={{ fontFamily: 'var(--font-code)', fontWeight: 900, color: '#ffffff' }}>{activeRule.label}</div>
                  </div>
                  <span style={{ color: '#4ade80', fontWeight: 900 }}>→</span>
                  <div>
                    <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>OUTPUT</div>
                    <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#4ade80' }}>{machineOutput}</div>
                  </div>
                </div>

                <div style={{ fontFamily: 'var(--font-code)', color: '#fef08a', fontWeight: 800, fontSize: '0.96rem' }}>
                  Work shown: {activeRule.stepsText(machineN)}
                </div>
              </div>

              <div className="glossy-panel" style={{ padding: 18 }}>
                <div style={{ fontWeight: 900, color: '#fde047', marginBottom: 10 }}>POSITION vs VALUE TABLE ({activeRule.label})</div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-code)' }}>
                  <thead>
                    <tr style={{ borderBottom: '1.5px solid rgba(255,255,255,0.2)', color: '#38bdf8' }}>
                      <th style={{ padding: '8px', textAlign: 'left' }}>Position (n)</th>
                      <th style={{ padding: '8px', textAlign: 'left' }}>Calculation</th>
                      <th style={{ padding: '8px', textAlign: 'right' }}>Term Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[1, 2, 3, 4, 5, machineN > 5 ? machineN : 6].map((k) => (
                      <tr
                        key={k}
                        style={{
                          background: k === machineN ? 'rgba(250, 204, 21, 0.16)' : 'transparent',
                          borderBottom: '1px solid rgba(255,255,255,0.08)',
                        }}
                      >
                        <td style={{ padding: '8px', fontWeight: 800 }}>n = {k}</td>
                        <td style={{ padding: '8px', color: '#cbd5e1', fontSize: '0.86rem' }}>{activeRule.stepsText(k)}</td>
                        <td style={{ padding: '8px', textAlign: 'right', fontWeight: 900, color: '#4ade80' }}>{activeRule.evaluate(k)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TOOL E: Geometric Pattern Explorer */}
          {tool.id === 'geometric-explorer' && (
            <div className="split-grid-2" style={{ alignItems: 'start' }}>
              <div className="glossy-panel" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {GEOMETRIC_PATTERNS.map((g, idx) => (
                    <button
                      key={g.id}
                      type="button"
                      className={`sim-gloss-chip ${geoIdx === idx ? 'active' : ''}`}
                      onClick={() => {
                        playSFX('click');
                        setGeoIdx(idx);
                        setGeoPick(null);
                      }}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>

                <div
                  style={{
                    borderRadius: 16,
                    padding: 18,
                    background: '#f8fafc',
                    color: '#1e1b4b',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 10,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  {geoItem.items.map((sym, idx) => (
                    <div
                      key={idx}
                      style={{
                        minWidth: 52,
                        height: 52,
                        padding: '0 10px',
                        borderRadius: 12,
                        background: '#e0e7ff',
                        border: '2px solid #6366f1',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: sym.length > 2 ? '0.85rem' : '1.45rem',
                        fontWeight: 900,
                      }}
                    >
                      {sym}
                    </div>
                  ))}
                  <div
                    style={{
                      minWidth: 54,
                      height: 54,
                      borderRadius: 12,
                      background: '#fef08a',
                      border: '2.5px dashed #d97706',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.3rem',
                      fontWeight: 900,
                      color: '#92400e',
                    }}
                  >
                    {geoPick || '?'}
                  </div>
                </div>
              </div>

              <div className="glossy-panel" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ fontWeight: 900, color: '#fde047' }}>PREDICT THE NEXT GEOMETRIC STAGE:</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {geoItem.choices.map((ch) => {
                    const isCorrect = ch === geoItem.nextAnswer;
                    const picked = geoPick === ch;
                    const cls = picked ? (isCorrect ? 'correct' : 'wrong') : '';
                    return (
                      <button
                        key={ch}
                        type="button"
                        className={`option-card-btn ${cls}`}
                        onClick={() => {
                          setGeoPick(ch);
                          if (isCorrect) {
                            playSFX('correct');
                            speakByteLine(geoItem.ruleText, 'celebration', audioEnabled);
                          } else {
                            playSFX('wrong');
                          }
                        }}
                      >
                        <span>{ch}</span>
                      </button>
                    );
                  })}
                </div>
                {geoPick && (
                  <div className="glossy-panel-cyan" style={{ padding: 12, fontSize: '0.92rem', fontWeight: 700, color: '#ffffff' }}>
                    {geoPick === geoItem.nextAnswer ? `✅ ${geoItem.ruleText}` : 'Look closely at how the shapes repeat or rotate!'}
                  </div>
                )}
              </div>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 22 }}>
            <button
              type="button"
              className="btn-gold"
              onClick={() => {
                playSFX('celebrate');
                onCompleteSimulate();
              }}
            >
              Enter 6 Mathematics Games <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

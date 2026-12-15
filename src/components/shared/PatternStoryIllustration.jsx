import React, { useEffect, useState } from 'react';
import { assetUrl } from '../../utils/audio.js';

const SCENE_CONFIG = {
  'missing-sequence': {
    src: 'story/ch1.jpg',
    tag: 'BRIDGE VOLTAGE GLIMPSE',
    alt: 'Alex and Byte examining a glowing holographic sequence 5, 9, 13, 17, ? connected by +4 arcs in their Maker Studio',
    steps: ['5', '9', '13', '17', '?'],
    jumps: ['+4', '+4', '+4', '+4'],
    solvedValue: '21',
    caption: 'Notice how every consecutive bridge lamp adds +4 volts',
    solvedCaption: 'Bridge powered! 17 + 4 = 21 volts!',
  },
  'growing-garden': {
    src: 'story/ch2.jpg',
    tag: 'GARDEN GROWTH GLIMPSE',
    alt: 'Alex and Byte inspecting glowing L-shaped mint and gold garden tile stages 1, 4, and 7 on their glass workbench',
    steps: ['S1: 1', 'S2: 4', 'S3: 7', 'S4: ?'],
    jumps: ['+3', '+3', '+3'],
    solvedValue: 'S4: 10',
    caption: 'Each new garden stage adds +3 glowing border tiles',
    solvedCaption: 'Sky Garden bloomed! 7 + 3 = 10 tiles!',
  },
  'number-tower': {
    src: 'story/ch3.jpg',
    tag: 'NUMBER TOWER GLIMPSE',
    alt: 'Alex and Byte admiring glowing golden triangular sphere stacks beside an electric-blue square block tower',
    steps: ['1', '3', '6', '10', '?'],
    jumps: ['+2', '+3', '+4', '+5'],
    solvedValue: '15',
    caption: 'Each balcony adds +2, +3, +4, then +5 more dots',
    solvedCaption: 'Tower gears locked! 10 + 5 = 15 dots!',
  },
  'rule-machine': {
    src: 'story/ch4.jpg',
    tag: 'RULE MACHINE GLIMPSE',
    alt: 'Alex and Byte sending an amber n=10 beam into a floating glowing 3n + 2 glass prism',
    steps: ['n = 10', '3(10) + 2', 'Result: ?'],
    jumps: ['input', '='],
    solvedValue: 'Result: 32',
    caption: 'Substitute n = 10 straight into the rule 3n + 2',
    solvedCaption: 'Rule Machine ready! 3(10) + 2 = 32!',
  },
  'restore-city': {
    src: 'story/ch5.jpg',
    tag: 'CITADEL BEACON GLIMPSE',
    alt: 'Alex and Byte cheering over a glowing illuminated Pattern City hologram with a 2n + 1 beacon crest',
    steps: ['n = 6', '2(6) + 1', 'Beacon: ?'],
    jumps: ['rule', '='],
    solvedValue: 'Beacon: 13',
    caption: 'Evaluate 2n + 1 at n = 6 to unlock the Grand Beacon',
    solvedCaption: 'Pattern City restored! 2(6) + 1 = 13!',
  },
};

/**
 * Preloads all 5 Story images into browser cache on app startup so Story loads instantaneously.
 */
let preloadedOnce = false;
export function preloadStoryImages() {
  if (preloadedOnce || typeof Image === 'undefined') return;
  preloadedOnce = true;
  Object.values(SCENE_CONFIG).forEach((cfg) => {
    const img = new Image();
    img.decoding = 'async';
    img.src = assetUrl(cfg.src);
  });
}

/**
 * Clean, high-contrast 3D Maker Studio storybook visual with smooth subtle motion,
 * zero-delay stacked preloaded artwork, and an interactive glossy math-jump glimpse bar.
 */
export default function PatternStoryIllustration({ sceneType = 'missing-sequence', solved = false }) {
  const cfg = SCENE_CONFIG[sceneType] || SCENE_CONFIG['missing-sequence'];
  const [pulseStep, setPulseStep] = useState(0);

  useEffect(() => {
    preloadStoryImages();
  }, []);

  useEffect(() => {
    setPulseStep(0);
    const id = setInterval(() => {
      setPulseStep((s) => (s + 1) % cfg.steps.length);
    }, 1050);
    return () => clearInterval(id);
  }, [sceneType, cfg.steps.length]);

  const progressPct = ((pulseStep + 1) / cfg.steps.length) * 100;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        borderRadius: 20,
        overflow: 'hidden',
        background: '#120938',
      }}
    >
      {/* Stacked Pre-Decoded 3D Artwork Frame (Zero Flicker / Instant Chapter Switching) */}
      <div style={{ overflow: 'hidden', position: 'relative', width: '100%', aspectRatio: '4 / 3' }}>
        {Object.entries(SCENE_CONFIG).map(([key, item]) => {
          const isCurrent = key === sceneType;
          return (
            <img
              key={key}
              src={assetUrl(item.src)}
              alt={item.alt}
              loading="eager"
              decoding="sync"
              fetchPriority={isCurrent ? 'high' : 'auto'}
              className={isCurrent ? 'story-scene-motion' : undefined}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                transformOrigin: 'center center',
                opacity: isCurrent ? 1 : 0,
                pointerEvents: isCurrent ? 'auto' : 'none',
                transition: 'opacity 0.25s ease',
              }}
            />
          );
        })}

        {/* Subtle Top-Left Live Tag */}
        <div
          style={{
            position: 'absolute',
            top: 12,
            left: 12,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 7,
            padding: '5px 12px',
            borderRadius: 999,
            background: 'rgba(13, 10, 46, 0.82)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(56, 189, 248, 0.5)',
            color: '#bae6fd',
            fontFamily: 'var(--font-code)',
            fontSize: '0.7rem',
            fontWeight: 800,
            letterSpacing: '0.05em',
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: solved ? '#4ade80' : '#facc15',
              boxShadow: solved ? '0 0 8px #4ade80' : '0 0 8px #facc15',
            }}
          />
          {cfg.tag}
        </div>
      </div>

      {/* Sleek Bottom Glossy Math-Jump Glimpse Bar */}
      <div
        style={{
          position: 'relative',
          padding: '14px 14px 12px',
          background: 'linear-gradient(180deg, rgba(22, 13, 64, 0.96) 0%, rgba(11, 7, 38, 0.99) 100%)',
          borderTop: '1.5px solid rgba(129, 140, 248, 0.42)',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        {/* Interactive Glossy Pills + Jump Badges */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: 6 }}>
          {cfg.steps.map((rawVal, idx) => {
            const isLast = idx === cfg.steps.length - 1;
            const displayVal = isLast && solved ? cfg.solvedValue : rawVal;
            const isActive = pulseStep === idx;
            const jumpText = cfg.jumps[idx];
            const isJumpLit = pulseStep === idx || pulseStep === idx + 1;

            return (
              <React.Fragment key={idx}>
                <button
                  type="button"
                  onClick={() => setPulseStep(idx)}
                  style={{
                    minWidth: 44,
                    height: 38,
                    padding: '0 12px',
                    borderRadius: 999,
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.94rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    background:
                      isLast && solved
                        ? 'radial-gradient(circle at 32% 28%, #bbf7d0 0%, #22c55e 60%, #15803d 100%)'
                        : isActive
                        ? 'radial-gradient(circle at 32% 28%, #fef9c3 0%, #facc15 58%, #ca8a04 100%)'
                        : 'radial-gradient(circle at 32% 28%, rgba(99,102,241,0.45) 0%, rgba(30,27,75,0.92) 85%)',
                    color: (isLast && solved) || isActive ? '#0c0424' : '#ffffff',
                    border:
                      isActive
                        ? '2px solid #ffffff'
                        : isLast && solved
                        ? '2px solid #86efac'
                        : '1.5px solid rgba(165, 180, 252, 0.42)',
                    boxShadow: isActive
                      ? '0 0 18px rgba(250, 204, 21, 0.65), inset 0 2px 4px rgba(255,255,255,0.75)'
                      : 'inset 0 2px 4px rgba(255,255,255,0.18), 0 4px 10px rgba(0,0,0,0.35)',
                    transform: isActive ? 'translateY(-2px) scale(1.06)' : 'scale(1)',
                    transition: 'all 0.24s ease',
                  }}
                >
                  {displayVal}
                </button>

                {!isLast && jumpText && (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 26 }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-code)',
                        fontSize: '0.68rem',
                        fontWeight: 900,
                        color: isJumpLit ? '#fde047' : '#7dd3fc',
                        transition: 'color 0.2s ease',
                      }}
                    >
                      {jumpText}
                    </span>
                    <span
                      style={{
                        fontSize: '0.78rem',
                        lineHeight: 0.9,
                        color: isJumpLit ? '#fde047' : '#38bdf8',
                        fontWeight: 900,
                      }}
                    >
                      →
                    </span>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Dynamic Caption + Sleek Thin Progress Sweep */}
        <div
          style={{
            textAlign: 'center',
            fontSize: '0.84rem',
            fontWeight: 800,
            color: solved ? '#86efac' : '#e2e8f0',
          }}
        >
          {solved ? cfg.solvedCaption : cfg.caption}
        </div>

        <div
          style={{
            width: '100%',
            height: 4,
            borderRadius: 999,
            background: 'rgba(255, 255, 255, 0.1)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${progressPct}%`,
              height: '100%',
              background: solved
                ? 'linear-gradient(90deg, #4ade80, #22c55e)'
                : 'linear-gradient(90deg, #38bdf8, #facc15)',
              transition: 'width 0.35s ease',
            }}
          />
        </div>
      </div>
    </div>
  );
}

import React from 'react';

const FLOATING_ITEMS = [
  { text: '3n + 2', top: '11%', left: '6%', rot: '-7deg', size: '1.35rem' },
  { text: '1, 4, 9, 16', top: '18%', right: '7%', rot: '7deg', size: '1.3rem' },
  { text: 'n²', top: '46%', left: '5%', rot: '-10deg', size: '1.65rem' },
  { text: '1, 3, 6, 10', top: '54%', right: '5%', rot: '6deg', size: '1.3rem' },
  { text: '2n + 1', bottom: '18%', left: '8%', rot: '5deg', size: '1.35rem' },
  { text: '+3 · +3 · +3', bottom: '12%', right: '8%', rot: '-8deg', size: '1.25rem' },
];

export default function FloatingPatternSymbols() {
  return (
    <div className="floating-symbols" aria-hidden="true">
      {FLOATING_ITEMS.map((item, idx) => (
        <span
          key={idx}
          className="floating-symbol"
          style={{
            top: item.top,
            bottom: item.bottom,
            left: item.left,
            right: item.right,
            fontSize: item.size,
            transform: `rotate(${item.rot})`,
          }}
        >
          {item.text}
        </span>
      ))}
    </div>
  );
}

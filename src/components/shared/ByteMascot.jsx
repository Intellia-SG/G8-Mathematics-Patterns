import React from 'react';

/**
 * Byte: Intellia360's animated Pattern Architect robot mascot.
 * Expressions: 'happy' | 'thinking' | 'curious' | 'explaining' | 'encouraging' | 'celebration'
 */
export default function ByteMascot({
  expression = 'happy',
  size = 110,
  speaking = false,
  className = '',
}) {
  const glowColor =
    expression === 'celebration'
      ? '#fbbf24'
      : expression === 'thinking'
      ? '#38bdf8'
      : expression === 'encouraging'
      ? '#34d399'
      : expression === 'curious'
      ? '#f472b6'
      : '#a78bfa';

  return (
    <div
      className={`byte-mascot-wrap ${speaking ? 'speaking' : ''} ${className}`}
      style={{
        width: size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        flexShrink: 0,
      }}
      aria-label={`Byte the robot looking ${expression}`}
    >
      <svg
        viewBox="0 0 120 120"
        width={size}
        height={size}
        style={{ filter: `drop-shadow(0 8px 18px ${glowColor}55)`, overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="byteBodyGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="55%" stopColor="#4338ca" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </linearGradient>
          <linearGradient id="byteVisorGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <linearGradient id="byteGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        {/* Celebration sparkles */}
        {expression === 'celebration' && (
          <g>
            <text x="8" y="24" fontSize="14">✨</text>
            <text x="98" y="24" fontSize="14">⭐</text>
            <text x="12" y="96" fontSize="12">🌟</text>
          </g>
        )}

        {/* Antenna */}
        <line x1="60" y1="12" x2="60" y2="24" stroke="#cbd5e1" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="60" cy="10" r="5.5" fill={glowColor} />

        {/* Ears / Side Receivers */}
        <rect x="13" y="46" width="9" height="22" rx="4.5" fill="url(#byteGold)" />
        <rect x="98" y="46" width="9" height="22" rx="4.5" fill="url(#byteGold)" />

        {/* Head */}
        <rect x="20" y="24" width="80" height="62" rx="18" fill="url(#byteBodyGrad)" stroke="rgba(255,255,255,0.28)" strokeWidth="2.5" />

        {/* Visor */}
        <rect x="29" y="34" width="62" height="38" rx="12" fill="url(#byteVisorGrad)" stroke={glowColor} strokeWidth="2" />

        {/* Eyes & Mouth by Expression */}
        {expression === 'happy' && (
          <g>
            <circle cx="46" cy="50" r="5" fill="#38bdf8" />
            <circle cx="74" cy="50" r="5" fill="#38bdf8" />
            <circle cx="47.5" cy="48.5" r="1.7" fill="#fff" />
            <circle cx="75.5" cy="48.5" r="1.7" fill="#fff" />
            <path d="M48 61 Q60 69 72 61" fill="none" stroke="#34d399" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {expression === 'celebration' && (
          <g>
            <path d="M40 52 Q46 43 52 52" fill="none" stroke="#fbbf24" strokeWidth="3.4" strokeLinecap="round" />
            <path d="M68 52 Q74 43 80 52" fill="none" stroke="#fbbf24" strokeWidth="3.4" strokeLinecap="round" />
            <path d="M46 60 Q60 72 74 60 Z" fill="#fbbf24" />
          </g>
        )}

        {expression === 'thinking' && (
          <g>
            <circle cx="46" cy="50" r="4.5" fill="#38bdf8" />
            <rect x="68" y="48" width="12" height="3.5" rx="1.7" fill="#38bdf8" />
            <line x1="50" y1="62" x2="68" y2="60" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" />
            <circle cx="101" cy="22" r="3" fill="#a78bfa" />
            <circle cx="108" cy="14" r="4.5" fill="#c4b5fd" />
          </g>
        )}

        {expression === 'curious' && (
          <g>
            <circle cx="46" cy="50" r="6" fill="#f472b6" />
            <circle cx="74" cy="51" r="4" fill="#38bdf8" />
            <circle cx="47.5" cy="48.5" r="2" fill="#fff" />
            <circle cx="60" cy="63" r="3.6" fill="none" stroke="#f472b6" strokeWidth="2.5" />
          </g>
        )}

        {expression === 'explaining' && (
          <g>
            <rect x="40" y="46" width="11" height="7" rx="3.5" fill="#38bdf8" />
            <rect x="69" y="46" width="11" height="7" rx="3.5" fill="#38bdf8" />
            <path d="M49 61 Q60 66 71 61" fill="none" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {expression === 'encouraging' && (
          <g>
            <path d="M41 51 Q46 46 51 51" fill="none" stroke="#34d399" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="74" cy="50" r="5" fill="#34d399" />
            <circle cx="75.5" cy="48.5" r="1.6" fill="#fff" />
            <path d="M48 61 Q60 68 72 61" fill="none" stroke="#34d399" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {/* Mini Collar + Pattern Badge */}
        <rect x="34" y="88" width="52" height="22" rx="10" fill="url(#byteBodyGrad)" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
        <text x="60" y="103" textAnchor="middle" fill="#fbbf24" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          n² · Δ
        </text>
      </svg>
    </div>
  );
}

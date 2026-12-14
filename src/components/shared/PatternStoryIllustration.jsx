import React, { useId } from 'react';

/**
 * Bright, light-pastel animated cartoon storybook scenes starring Tanvi & Byte
 * restoring Pattern City across 5 Mathematical Pattern chapters.
 */
export default function PatternStoryIllustration({ sceneType = 'missing-sequence', solved = false }) {
  const uid = useId().replace(/:/g, '');

  return (
    <svg
      viewBox="0 0 480 320"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 20 }}
      role="img"
      aria-label={`Pattern City storybook scene: ${sceneType}`}
    >
      <defs>
        <linearGradient id={`sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="55%" stopColor="#e0e7ff" />
          <stop offset="100%" stopColor="#fef3c7" />
        </linearGradient>
        <linearGradient id={`hill-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#86efac" />
          <stop offset="100%" stopColor="#22c55e" />
        </linearGradient>
        <linearGradient id={`byteGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="480" height="320" rx="20" fill={`url(#sky-${uid})`} />

      <g>
        <circle cx="418" cy="54" r="34" fill="#fde047" opacity="0.45">
          <animate attributeName="r" values="32;38;32" dur="3.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="418" cy="54" r="22" fill="#facc15" />
      </g>

      <g fill="#ffffff" opacity="0.9">
        <ellipse cx="98" cy="56" rx="34" ry="14" />
        <circle cx="84" cy="46" r="13" />
        <circle cx="106" cy="45" r="15" />
      </g>

      <path d="M 0 236 Q 120 190 250 220 T 480 208 L 480 320 L 0 320 Z" fill="#c7d2fe" />
      <path d="M 0 252 Q 140 220 280 252 T 480 242 L 480 320 L 0 320 Z" fill={`url(#hill-${uid})`} />

      <rect x="16" y="14" width="212" height="28" rx="14" fill="#ffffff" stroke="#a855f7" strokeWidth="2" />
      <text x="122" y="32" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#581c87" fontFamily="Nunito, sans-serif">
        🏙️ Pattern City District
      </text>

      {/* Scene Centerpiece Canvas */}
      <g transform="translate(122, 52)">
        <rect x="0" y="0" width="236" height="178" rx="18" fill="#ffffff" stroke="#f59e0b" strokeWidth="3" />
        <rect x="8" y="8" width="220" height="24" rx="10" fill="#fef3c7" />
        <text x="118" y="24" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#92400e" fontFamily="Nunito, sans-serif">
          {sceneType === 'missing-sequence' && '🌉 Bridge Lamps (+4 each step)'}
          {sceneType === 'growing-garden' && '🌷 Sky Garden Tile Stages (+3)'}
          {sceneType === 'number-tower' && '🏰 Triangular Balcony Dots'}
          {sceneType === 'rule-machine' && '⚙️ Rule Engine: 3n + 2'}
          {sceneType === 'restore-city' && '🌟 Grand Citadel Beacon'}
        </text>

        {sceneType === 'missing-sequence' && (
          <g transform="translate(16, 60)">
            {['5', '9', '13', '17', solved ? '21' : '?'].map((val, idx) => (
              <g key={idx} transform={`translate(${idx * 42}, 0)`}>
                <circle
                  cx="18"
                  cy="24"
                  r="17"
                  fill={val === '?' ? '#fee2e2' : '#fef08a'}
                  stroke={val === '?' ? '#ef4444' : '#eab308'}
                  strokeWidth="2.2"
                />
                <text x="18" y="29" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1e1b4b" fontFamily="monospace">
                  {val}
                </text>
                {idx < 4 && (
                  <text x="38" y="54" textAnchor="middle" fontSize="10" fontWeight="900" fill="#0284c7" fontFamily="monospace">
                    +4
                  </text>
                )}
              </g>
            ))}
          </g>
        )}

        {sceneType === 'growing-garden' && (
          <g transform="translate(18, 52)">
            {[1, 4, 7].map((cnt, sIdx) => (
              <g key={sIdx} transform={`translate(${sIdx * 70}, 0)`}>
                <rect x="0" y="0" width="58" height="92" rx="10" fill="#ecfdf5" stroke="#34d399" strokeWidth="1.6" />
                <text x="29" y="18" textAnchor="middle" fontSize="10" fontWeight="900" fill="#047857">
                  Stage {sIdx + 1}
                </text>
                <text x="29" y="54" textAnchor="middle" fontSize="19" fontWeight="900" fill="#1e1b4b" fontFamily="monospace">
                  {cnt}
                </text>
                <text x="29" y="76" textAnchor="middle" fontSize="10" fontWeight="800" fill="#059669">
                  tiles
                </text>
              </g>
            ))}
          </g>
        )}

        {sceneType === 'number-tower' && (
          <g transform="translate(36, 48)">
            {[1, 2, 3, 4, solved ? 5 : 0].map((dots, rowIdx) =>
              dots === 0 ? null : (
                <g key={rowIdx} transform={`translate(${(5 - dots) * 14}, ${rowIdx * 22})`}>
                  {Array.from({ length: dots }).map((_, dIdx) => (
                    <circle key={dIdx} cx={dIdx * 28 + 14} cy="10" r="8" fill="#6366f1" stroke="#fde047" strokeWidth="2" />
                  ))}
                </g>
              )
            )}
          </g>
        )}

        {sceneType === 'rule-machine' && (
          <g transform="translate(24, 58)">
            <rect x="0" y="16" width="52" height="44" rx="10" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" />
            <text x="26" y="43" textAnchor="middle" fontSize="12" fontWeight="900" fill="#1e3a8a" fontFamily="monospace">
              n=10
            </text>
            <text x="64" y="43" fontSize="16" fill="#f59e0b" fontWeight="900">→</text>
            <rect x="78" y="8" width="66" height="60" rx="14" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.5" />
            <text x="111" y="42" textAnchor="middle" fontSize="13" fontWeight="900" fill="#92400e" fontFamily="monospace">
              3n + 2
            </text>
            <text x="152" y="43" fontSize="16" fill="#22c55e" fontWeight="900">→</text>
            <rect x="166" y="16" width="46" height="44" rx="10" fill="#dcfce7" stroke="#22c55e" strokeWidth="2" />
            <text x="189" y="43" textAnchor="middle" fontSize="14" fontWeight="900" fill="#14532d" fontFamily="monospace">
              {solved ? '32' : '?'}
            </text>
          </g>
        )}

        {sceneType === 'restore-city' && (
          <g transform="translate(28, 48)">
            <rect x="10" y="34" width="34" height="72" rx="6" fill="#818cf8" />
            <rect x="66" y="14" width="44" height="92" rx="6" fill={solved ? '#facc15' : '#cbd5e1'} stroke="#4f46e5" strokeWidth="2" />
            <rect x="132" y="42" width="34" height="64" rx="6" fill="#34d399" />
            <text x="88" y="64" textAnchor="middle" fontSize="18" fontWeight="900" fill="#1e1b4b">
              {solved ? '13 ✨' : '2n+1'}
            </text>
          </g>
        )}
      </g>

      {/* CARTOON STUDENT TANVI */}
      <g transform="translate(22, 134)">
        <ellipse cx="44" cy="144" rx="30" ry="7" fill="rgba(22, 101, 52, 0.24)" />
        <circle cx="16" cy="40" r="13" fill="#4a2c2a" />
        <circle cx="72" cy="40" r="13" fill="#4a2c2a" />
        <rect x="30" y="114" width="10" height="22" rx="5" fill="#fed7aa" />
        <rect x="48" y="114" width="10" height="22" rx="5" fill="#fed7aa" />
        <rect x="25" y="132" width="17" height="9" rx="4" fill="#ec4899" stroke="#ffffff" strokeWidth="1.2" />
        <rect x="46" y="132" width="17" height="9" rx="4" fill="#ec4899" stroke="#ffffff" strokeWidth="1.2" />
        <path d="M 22 68 L 66 68 L 72 116 L 16 116 Z" fill="#f472b6" stroke="#ffffff" strokeWidth="2" />
        <circle cx="44" cy="38" r="24" fill="#ffe0bd" stroke="#4a2c2a" strokeWidth="1.6" />
        <path d="M 20 33 Q 44 9 68 33 Q 56 20 44 27 Q 32 20 20 33 Z" fill="#4a2c2a" />
        <circle cx="36" cy="40" r="4" fill="#1e1b4b" />
        <circle cx="52" cy="40" r="4" fill="#1e1b4b" />
        <circle cx="37.2" cy="38.4" r="1.4" fill="#ffffff" />
        <circle cx="53.2" cy="38.4" r="1.4" fill="#ffffff" />
        <path d="M 38 50 Q 44 56 50 50" stroke="#c2410c" strokeWidth="2.3" fill="none" strokeLinecap="round" />
      </g>

      <rect x="32" y="282" width="68" height="24" rx="12" fill="#ffffff" stroke="#ec4899" strokeWidth="2" />
      <text x="66" y="298" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#be185d" fontFamily="Nunito, sans-serif">
        Tanvi
      </text>

      {/* BYTE ROBOT */}
      <g transform="translate(362, 138)">
        {solved && (
          <animateTransform attributeName="transform" type="translate" values="362,138;362,128;362,138" dur="0.9s" repeatCount="indefinite" />
        )}
        <ellipse cx="44" cy="140" rx="30" ry="7" fill="rgba(22, 101, 52, 0.24)" />
        <line x1="44" y1="22" x2="44" y2="8" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="44" cy="6" r="6" fill={solved ? '#4ade80' : '#facc15'} stroke="#ffffff" strokeWidth="1.5" />
        <rect x="6" y="42" width="9" height="20" rx="4.5" fill="#facc15" stroke="#ffffff" strokeWidth="1.4" />
        <rect x="73" y="42" width="9" height="20" rx="4.5" fill="#facc15" stroke="#ffffff" strokeWidth="1.4" />
        <rect x="14" y="22" width="60" height="62" rx="16" fill={`url(#byteGrad-${uid})`} stroke="#ffffff" strokeWidth="2.2" />
        <rect x="22" y="33" width="44" height="29" rx="9" fill="#0f172a" stroke="#7dd3fc" strokeWidth="1.8" />
        <circle cx="35" cy="46" r="3.8" fill="#38bdf8" />
        <circle cx="53" cy="46" r="3.8" fill="#38bdf8" />
        <path d="M 36 55 Q 44 60 52 55" stroke="#fde047" strokeWidth="2.3" fill="none" strokeLinecap="round" />
        <rect x="24" y="84" width="13" height="9" rx="4.5" fill="#facc15" stroke="#ffffff" strokeWidth="1.2" />
        <rect x="51" y="84" width="13" height="9" rx="4.5" fill="#facc15" stroke="#ffffff" strokeWidth="1.2" />
      </g>

      <rect x="370" y="282" width="72" height="24" rx="12" fill="#ffffff" stroke="#38bdf8" strokeWidth="2" />
      <text x="406" y="298" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#0369a1" fontFamily="Nunito, sans-serif">
        Byte 🤖
      </text>
    </svg>
  );
}

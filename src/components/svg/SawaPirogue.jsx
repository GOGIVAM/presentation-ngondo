import React from 'react'

/**
 * Silhouette stylisée d'une pirogue Sawa.
 * Animation : balancement très léger (rotation ±2°) en boucle 4s.
 * Usage : <SawaPirogue width={200} color="#1655C0" />
 */
export default function SawaPirogue({ width = 200, color = '#1655C0', opacity = 1 }) {
  const height = Math.round(width * 0.38)

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 200 76"
      aria-hidden="true"
      style={{ display: 'block', overflow: 'visible' }}
    >
      <g>
        {/* Balancement doux */}
        <animateTransform
          attributeName="transform"
          type="rotate"
          values="0 100 58; 2 100 58; 0 100 58; -2 100 58; 0 100 58"
          dur="4s"
          repeatCount="indefinite"
          calcMode="spline"
          keySplines="0.45 0.05 0.55 0.95; 0.45 0.05 0.55 0.95; 0.45 0.05 0.55 0.95; 0.45 0.05 0.55 0.95"
        />

        {/* Coque principale */}
        <path
          d="M10,55 Q40,30 100,28 Q160,30 190,55 Q160,68 100,70 Q40,68 10,55 Z"
          fill={color}
          opacity={opacity}
        />

        {/* Proue élevée (avant) */}
        <path
          d="M188,55 Q196,42 192,35 Q188,42 182,52 Z"
          fill={color}
          opacity={opacity * 0.9}
        />

        {/* Poupe (arrière) */}
        <path
          d="M12,55 Q4,48 8,40 Q12,48 18,53 Z"
          fill={color}
          opacity={opacity * 0.9}
        />

        {/* Reflet de surface */}
        <path
          d="M40,42 Q100,36 160,42"
          stroke="#fff"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          opacity={opacity * 0.25}
        />

        {/* Pagaie stylisée */}
        <line x1="120" y1="32" x2="130" y2="18" stroke={color === '#fff' ? '#E87722' : '#fff'} strokeWidth="1.5" strokeLinecap="round" opacity={opacity * 0.6} />
        <ellipse cx="130" cy="14" rx="5" ry="8" fill={color === '#fff' ? '#E87722' : '#fff'} opacity={opacity * 0.5}
          transform="rotate(-20 130 14)" />

        {/* Ondulation de l'eau sous la pirogue */}
        <path d="M20,66 Q60,72 100,66 Q140,60 180,66" stroke={color} strokeWidth="1.2"
          strokeLinecap="round" fill="none" opacity={opacity * 0.3}>
          <animate attributeName="d"
            values="M20,66 Q60,72 100,66 Q140,60 180,66;M20,66 Q60,60 100,66 Q140,72 180,66;M20,66 Q60,72 100,66 Q140,60 180,66"
            dur="4s" repeatCount="indefinite" />
        </path>
      </g>
    </svg>
  )
}

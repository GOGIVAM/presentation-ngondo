import React from 'react'

export default function IconPeople({ size = 64, color = '#E87722' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="22" cy="22" r="7" stroke={color} strokeWidth="2" fill="none" />
      <path d="M10,52 Q10,38 22,38 Q34,38 34,52" stroke={color} strokeWidth="2" fill="none" />
      <circle cx="44" cy="26" r="6" stroke={color} strokeWidth="2" fill="none" />
      <path d="M32,52 Q32,40 44,40 Q56,40 56,52" stroke={color} strokeWidth="2" fill="none" />
      <line x1="34" y1="22" x2="38" y2="22" stroke={color} strokeWidth="1.5" strokeDasharray="2 2">
        <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
      </line>
    </svg>
  )
}
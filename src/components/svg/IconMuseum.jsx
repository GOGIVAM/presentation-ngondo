import React from 'react'

export default function IconMuseum({ size = 64, color = '#E87722' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="10" y="20" width="44" height="32" stroke={color} strokeWidth="2" fill="none" />
      <rect x="16" y="26" width="10" height="14" stroke={color} strokeWidth="1.5" fill="none" />
      <rect x="38" y="26" width="10" height="14" stroke={color} strokeWidth="1.5" fill="none" />
      {/* Cadres animés */}
      <line x1="20" y1="32" x2="22" y2="32" stroke={color} strokeWidth="1">
        <animate attributeName="opacity" values="0.4;1;0.4" dur="3s" repeatCount="indefinite" />
      </line>
      <circle cx="43" cy="32" r="2" fill="none" stroke={color} strokeWidth="1">
        <animate attributeName="opacity" values="0.4;1;0.4" dur="3s" begin="1s" repeatCount="indefinite" />
      </circle>
      <line x1="8" y1="52" x2="56" y2="52" stroke={color} strokeWidth="2" />
      <polygon points="32,8 12,20 52,20" stroke={color} strokeWidth="2" fill="none" />
    </svg>
  )
}
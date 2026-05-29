import React from 'react'

export default function IconMobile({ size = 64, color = '#E87722' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="18" y="6" width="28" height="52" rx="4" stroke={color} strokeWidth="2" fill="none" />
      <line x1="18" y1="14" x2="46" y2="14" stroke={color} strokeWidth="1.5" />
      <line x1="18" y1="50" x2="46" y2="50" stroke={color} strokeWidth="1.5" />
      <circle cx="32" cy="54" r="2" fill={color} />
      {/* Onde de signal */}
      <path d="M28,28 Q32,24 36,28" stroke={color} strokeWidth="1.5" fill="none">
        <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" />
      </path>
      <path d="M26,32 Q32,26 38,32" stroke={color} strokeWidth="1.5" fill="none">
        <animate attributeName="opacity" values="0;1;0" dur="2s" begin="0.3s" repeatCount="indefinite" />
      </path>
      <circle cx="32" cy="36" r="2" fill={color}>
        <animate attributeName="r" values="2;3;2" dur="2s" repeatCount="indefinite" />
      </circle>
    </svg>
  )
}
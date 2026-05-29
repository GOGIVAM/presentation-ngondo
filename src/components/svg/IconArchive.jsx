import React from 'react'

export default function IconArchive({ size = 64, color = '#E87722' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="8" y="14" width="48" height="10" stroke={color} strokeWidth="2" fill="none" />
      <rect x="12" y="24" width="40" height="34" stroke={color} strokeWidth="2" fill="none" />
      <line x1="20" y1="36" x2="44" y2="36" stroke={color} strokeWidth="2">
        <animate attributeName="stroke-dasharray" values="0 24;24 0;0 24" dur="4s" repeatCount="indefinite" />
      </line>
      <line x1="20" y1="44" x2="44" y2="44" stroke={color} strokeWidth="2" />
      <line x1="20" y1="52" x2="36" y2="52" stroke={color} strokeWidth="2" />
      <circle cx="32" cy="14" r="3" fill={color}>
        <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" />
      </circle>
    </svg>
  )
}
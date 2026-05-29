import React from 'react'

export default function IconInstitution({ size = 64, color = '#E87722' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <polygon points="32,8 56,24 8,24" stroke={color} strokeWidth="2" fill="none" />
      <line x1="8" y1="24" x2="56" y2="24" stroke={color} strokeWidth="2" />
      <line x1="14" y1="24" x2="14" y2="48" stroke={color} strokeWidth="2" />
      <line x1="24" y1="24" x2="24" y2="48" stroke={color} strokeWidth="2" />
      <line x1="40" y1="24" x2="40" y2="48" stroke={color} strokeWidth="2" />
      <line x1="50" y1="24" x2="50" y2="48" stroke={color} strokeWidth="2" />
      <line x1="6" y1="52" x2="58" y2="52" stroke={color} strokeWidth="2" />
      <line x1="4" y1="56" x2="60" y2="56" stroke={color} strokeWidth="2" />
      <circle cx="32" cy="16" r="2" fill={color}>
        <animate attributeName="opacity" values="0.4;1;0.4" dur="3s" repeatCount="indefinite" />
      </circle>
    </svg>
  )
}
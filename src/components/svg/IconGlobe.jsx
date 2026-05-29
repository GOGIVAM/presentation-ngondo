import React from 'react'

export default function IconGlobe({ size = 64, color = '#E87722' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="24" stroke={color} strokeWidth="2" fill="none" />
      <ellipse cx="32" cy="32" rx="24" ry="10" stroke={color} strokeWidth="1.5" fill="none" />
      <ellipse cx="32" cy="32" rx="10" ry="24" stroke={color} strokeWidth="1.5" fill="none" />
      <line x1="8" y1="32" x2="56" y2="32" stroke={color} strokeWidth="1" opacity="0.6" />
      {/* Fracture animée */}
      <path d="M20,16 L26,28 L22,40 L30,52" stroke={color} strokeWidth="2" fill="none"
        strokeDasharray="60" strokeDashoffset="60">
        <animate attributeName="stroke-dashoffset" from="60" to="0" dur="3s" repeatCount="indefinite" />
      </path>
      <circle cx="32" cy="32" r="2" fill={color}>
        <animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite" />
      </circle>
    </svg>
  )
}
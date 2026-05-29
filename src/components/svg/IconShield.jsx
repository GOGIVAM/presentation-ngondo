import React from 'react'

export default function IconShield({ size = 64, color = '#E87722' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M32,4 L52,12 L52,32 Q52,48 32,60 Q12,48 12,32 L12,12 Z"
        stroke={color} strokeWidth="2" fill="none" />
      <path d="M22,30 L30,38 L42,24" stroke={color} strokeWidth="3" fill="none"
        strokeLinecap="round" strokeDasharray="40" strokeDashoffset="40">
        <animate attributeName="stroke-dashoffset" from="40" to="0" dur="1.6s" repeatCount="1" fill="freeze" />
      </path>
      <circle cx="32" cy="14" r="2" fill={color}>
        <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
      </circle>
    </svg>
  )
}
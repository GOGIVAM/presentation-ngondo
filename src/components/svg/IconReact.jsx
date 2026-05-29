import React from 'react'

export default function IconReact({ size = 320 }) {
  const color = '#61DAFB'
  return (
    <svg width={size} height={size} viewBox="0 0 320 320" aria-hidden="true">
      <circle cx="160" cy="160" r="14" fill={color} />
      <g fill="none" stroke={color} strokeWidth="3">
        <ellipse cx="160" cy="160" rx="120" ry="46">
          <animateTransform attributeName="transform" type="rotate"
            from="0 160 160" to="360 160 160" dur="14s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="160" cy="160" rx="120" ry="46">
          <animateTransform attributeName="transform" type="rotate"
            from="60 160 160" to="420 160 160" dur="10s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="160" cy="160" rx="120" ry="46">
          <animateTransform attributeName="transform" type="rotate"
            from="120 160 160" to="480 160 160" dur="18s" repeatCount="indefinite" />
        </ellipse>
      </g>
    </svg>
  )
}
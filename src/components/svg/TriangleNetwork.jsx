import React from 'react'

const NODES = [
  { id: 'top',    cx: 400, cy: 100, label: 'ngondo.cm',  sublabel: 'INSTITUTIONNEL' },
  { id: 'left',   cx: 160, cy: 490, label: 'app.ngondo', sublabel: 'OPÉRATIONNEL'  },
  { id: 'right',  cx: 640, cy: 490, label: 'diaspora',   sublabel: 'MONDIAL'       },
]

// Chemins des 3 arêtes du triangle (pour animateMotion)
const EDGES = [
  { id: 'tl', d: 'M400,100 L160,490', begin: '0s',    dur: '4s' },
  { id: 'tr', d: 'M400,100 L640,490', begin: '1.3s',  dur: '4s' },
  { id: 'lr', d: 'M160,490 L640,490', begin: '2.6s',  dur: '4s' },
]

export default function TriangleNetwork() {
  return (
    <svg viewBox="0 0 800 620" style={{ width: '100%', maxWidth: 720, height: 'auto' }} aria-hidden="true">
      <defs>
        {/* Glow externe sur les nœuds */}
        <filter id="nodeGlowFilter" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="8" result="glow" />
          <feMerge>
            <feMergeNode in="glow" />
            <feMergeNode in="glow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        {/* Glow léger sur les arêtes */}
        <filter id="edgeGlow" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        {/* Halo radial de chaque nœud */}
        <radialGradient id="haloOrange" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E87722" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#E87722" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="haloBlue" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1655C0" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#1655C0" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Arêtes du triangle */}
      {EDGES.map(edge => (
        <g key={edge.id}>
          <path
            d={edge.d}
            stroke="#E87722"
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="600"
            strokeDashoffset="600"
            filter="url(#edgeGlow)"
            opacity="0.6"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="600" to="0"
              dur="2s"
              begin={`${parseFloat(edge.begin) * 0.5}s`}
              fill="freeze"
            />
          </path>
          {/* Particule circulant sur l'arête */}
          <circle r="4" fill="#E87722" opacity="0.9">
            <animateMotion
              dur={edge.dur}
              begin={edge.begin}
              repeatCount="indefinite"
              path={edge.d}
            />
            <animate attributeName="opacity" values="0.9;0.3;0.9" dur={edge.dur} begin={edge.begin} repeatCount="indefinite" />
          </circle>
        </g>
      ))}

      {/* Nœuds */}
      {NODES.map((node, i) => (
        <g key={node.id} opacity="0">
          <animate attributeName="opacity" from="0" to="1"
            begin={`${1.4 + i * 0.3}s`} dur="0.7s" fill="freeze" />

          {/* Halo externe */}
          <circle cx={node.cx} cy={node.cy} r="72" fill="url(#haloOrange)" />

          {/* Anneau pulsant externe */}
          <circle cx={node.cx} cy={node.cy} r="44" fill="none"
            stroke="#E87722" strokeWidth="1" strokeOpacity="0.3">
            <animate attributeName="r" values="44;56;44" dur="3.5s"
              begin={`${i * 0.8}s`} repeatCount="indefinite" />
            <animate attributeName="stroke-opacity" values="0.3;0;0.3" dur="3.5s"
              begin={`${i * 0.8}s`} repeatCount="indefinite" />
          </circle>

          {/* Disque principal avec glow */}
          <circle cx={node.cx} cy={node.cy} r="34" fill="#1655C0" stroke="#fff" strokeWidth="2"
            filter="url(#nodeGlowFilter)">
            <animate attributeName="r" values="34;38;34" dur="3s"
              begin={`${i * 0.5}s`} repeatCount="indefinite" />
          </circle>

          {/* Label principal */}
          <text x={node.cx} y={node.cy + 5}
            textAnchor="middle" fill="#fff"
            fontFamily="Oswald" fontSize="14" fontWeight="700"
            style={{ textShadow: '0 1px 3px rgba(0,0,0,0.8)' }}>
            {node.label}
          </text>

          {/* Sous-label positionné autour du nœud */}
          <text
            x={node.cx}
            y={node.id === 'top' ? node.cy - 50 : node.cy + 58}
            textAnchor="middle"
            fill="#E87722"
            fontFamily="Barlow Condensed"
            fontSize="12"
            letterSpacing="2"
            fontWeight="600"
          >
            {node.sublabel}
          </text>
        </g>
      ))}
    </svg>
  )
}

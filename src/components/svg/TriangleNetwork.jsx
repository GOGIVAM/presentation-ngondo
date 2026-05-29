import React from 'react'
import logoNgondo from '../../assets/logo-ngondo.png'

// Pointed-top hexagon vertices
function hex(cx, cy, r) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (-90 + 60 * i) * Math.PI / 180
    return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`
  }).join(' ')
}

// Triangle vertices — larger triangle in 800×620 viewBox
const T  = { x: 400, y:  68 }   // top
const L  = { x: 105, y: 525 }   // left
const R  = { x: 695, y: 525 }   // right
const CX = 400
const CY = Math.round((T.y + L.y + R.y) / 3)  // 372

// Edge lengths (approx) for dasharray
const LEN_TL = Math.round(Math.hypot(T.x - L.x, T.y - L.y))  // ≈ 540
const LEN_TR = Math.round(Math.hypot(T.x - R.x, T.y - R.y))  // ≈ 540
const LEN_LR = Math.round(Math.hypot(L.x - R.x, L.y - R.y))  // ≈ 590

const NODES = [
  { id: 'top',   ...T, label: 'ngondo.cm',  sub: 'INSTITUTIONNEL', orange: true  },
  { id: 'left',  ...L, label: 'app.ngondo', sub: 'OPÉRATIONNEL',   orange: false },
  { id: 'right', ...R, label: 'diaspora',   sub: 'MONDIAL',        orange: false },
]

const EDGES = [
  { id: 'tl', d: `M${T.x},${T.y} L${L.x},${L.y}`, len: LEN_TL, begin: '0s'   },
  { id: 'tr', d: `M${T.x},${T.y} L${R.x},${R.y}`, len: LEN_TR, begin: '0.3s' },
  { id: 'lr', d: `M${L.x},${L.y} L${R.x},${R.y}`, len: LEN_LR, begin: '0.6s' },
]

function ticks(x1, y1, x2, y2, n = 9) {
  return Array.from({ length: n }, (_, i) => {
    const t = (i + 1) / (n + 1)
    const mx = x1 + (x2 - x1) * t
    const my = y1 + (y2 - y1) * t
    const len = Math.hypot(x2 - x1, y2 - y1)
    const nx = -(y2 - y1) / len * 7
    const ny =  (x2 - x1) / len * 7
    return { mx, my, nx, ny }
  })
}

const ALL_TICKS = [
  ticks(T.x, T.y, L.x, L.y),
  ticks(T.x, T.y, R.x, R.y),
  ticks(L.x, L.y, R.x, R.y),
]

export default function TriangleNetwork() {
  return (
    <svg viewBox="0 0 800 620"
      style={{ width: '100%', maxWidth: 820, height: 'auto' }}
      aria-hidden="true">
      <defs>
        <filter id="tn-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="8" result="b" />
          <feMerge>
            <feMergeNode in="b"/><feMergeNode in="b"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="tn-edge" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="2.2" result="b" />
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="tn-logo" x="-5%" y="-5%" width="110%" height="110%">
          <feColorMatrix type="saturate" values="0" />
        </filter>

        <radialGradient id="tn-fill-o" cx="50%" cy="35%" r="65%">
          <stop offset="0%"   stopColor="#FF8C35" />
          <stop offset="100%" stopColor="#b85318" />
        </radialGradient>
        <radialGradient id="tn-fill-b" cx="50%" cy="35%" r="65%">
          <stop offset="0%"   stopColor="#2a6de0" />
          <stop offset="100%" stopColor="#0a1e50" />
        </radialGradient>
        <radialGradient id="tn-halo-o" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#E87722" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#E87722" stopOpacity="0"    />
        </radialGradient>
        <radialGradient id="tn-halo-b" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#1655C0" stopOpacity="0.20" />
          <stop offset="100%" stopColor="#1655C0" stopOpacity="0"    />
        </radialGradient>

        <linearGradient id="tn-etl" x1={T.x} y1={T.y} x2={L.x} y2={L.y} gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#E87722" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#1655C0" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="tn-etr" x1={T.x} y1={T.y} x2={R.x} y2={R.y} gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#E87722" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#1655C0" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="tn-elr" x1={L.x} y1={L.y} x2={R.x} y2={R.y} gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#1655C0" stopOpacity="0.5" />
          <stop offset="50%"  stopColor="#E87722" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#1655C0" stopOpacity="0.5" />
        </linearGradient>

        {/* Triangle clip for logo */}
        <clipPath id="tn-tri-clip">
          <polygon points={`${T.x},${T.y} ${L.x},${L.y} ${R.x},${R.y}`} />
        </clipPath>
      </defs>

      {/* ── Triangle fill ── */}
      <polygon points={`${T.x},${T.y} ${L.x},${L.y} ${R.x},${R.y}`}
        fill="rgba(22,85,192,0.05)" stroke="none" />

      {/* ── Logo watermark — clipped to triangle ── */}
      <g clipPath="url(#tn-tri-clip)" opacity="0">
        <animate attributeName="opacity" from="0" to="1" begin="1.6s" dur="1s" fill="freeze" />
        <image
          href={logoNgondo}
          x={CX - 130} y={CY - 88}
          width="260" height="175"
          preserveAspectRatio="xMidYMid meet"
          opacity="0.07"
          filter="url(#tn-logo)"
        />
      </g>

      {/* ── Center rings ── */}
      <g opacity="0">
        <animate attributeName="opacity" from="0" to="1" begin="1.8s" dur="0.8s" fill="freeze" />
        {[116, 100, 86].map((r, i) => (
          <circle key={r} cx={CX} cy={CY} r={r}
            fill="none"
            stroke={i === 1 ? 'rgba(232,119,34,0.18)' : 'rgba(22,85,192,0.12)'}
            strokeWidth={i === 1 ? 1 : 0.7}
            strokeDasharray={i === 0 ? '4 6' : i === 2 ? '2 5' : 'none'} />
        ))}
        {[0, 60, 120, 180, 240, 300].map(deg => {
          const a = deg * Math.PI / 180
          return <line key={deg}
            x1={CX + 80 * Math.cos(a)} y1={CY + 80 * Math.sin(a)}
            x2={CX + 92 * Math.cos(a)} y2={CY + 92 * Math.sin(a)}
            stroke="rgba(232,119,34,0.35)" strokeWidth="1.2" />
        })}
      </g>

      {/* ── Edges ── */}
      {EDGES.map((e, ei) => (
        <g key={e.id}>
          {/* Shadow */}
          <path d={e.d} stroke="rgba(22,85,192,0.16)" strokeWidth="5" fill="none" />
          {/* Main line */}
          <path d={e.d}
            stroke={`url(#tn-e${e.id})`} strokeWidth="1.5" fill="none"
            strokeDasharray={e.len} strokeDashoffset={e.len}
            filter="url(#tn-edge)">
            <animate attributeName="stroke-dashoffset"
              from={e.len} to="0" begin={e.begin} dur="1.2s" fill="freeze"
              calcMode="spline" keyTimes="0;1" keySplines="0.4 0 0.2 1" />
          </path>
          {/* Tick marks */}
          <g opacity="0">
            <animate attributeName="opacity" from="0" to="1"
              begin={`${parseFloat(e.begin) + 1.3}s`} dur="0.4s" fill="freeze" />
            {ALL_TICKS[ei].map((tk, ti) => (
              <line key={ti}
                x1={tk.mx + tk.nx * 0.6} y1={tk.my + tk.ny * 0.6}
                x2={tk.mx - tk.nx * 0.6} y2={tk.my - tk.ny * 0.6}
                stroke="rgba(255,255,255,0.16)" strokeWidth="0.8" />
            ))}
          </g>
          {/* Particle */}
          <circle r="3.5" fill="#E87722" opacity="0.9" filter="url(#tn-edge)">
            <animateMotion path={e.d} dur="4s"
              begin={`${parseFloat(e.begin) + 1.4}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.9;0.3;0.9" dur="4s"
              begin={`${parseFloat(e.begin) + 1.4}s`} repeatCount="indefinite" />
          </circle>
          <circle r="2" fill="rgba(255,255,255,0.7)">
            <animateMotion path={e.d} dur="4s"
              begin={`${parseFloat(e.begin) + 3.4}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}

      {/* ── Nodes ── */}
      {NODES.map((node, i) => (
        <g key={node.id} opacity="0">
          <animate attributeName="opacity" from="0" to="1"
            begin={`${1.4 + i * 0.22}s`} dur="0.7s" fill="freeze" />

          {/* Halo */}
          <circle cx={node.x} cy={node.y} r="96"
            fill={`url(#tn-halo-${node.orange ? 'o' : 'b'})`} />

          {/* Outer hex rotating */}
          <g>
            <animateTransform attributeName="transform" type="rotate"
              from={`0 ${node.x} ${node.y}`}
              to={`${node.orange ? 360 : -360} ${node.x} ${node.y}`}
              dur={`${28 + i * 5}s`} repeatCount="indefinite" />
            <polygon points={hex(node.x, node.y, 70)}
              fill="none"
              stroke={node.orange ? 'rgba(232,119,34,0.30)' : 'rgba(22,85,192,0.30)'}
              strokeWidth="1.2" strokeDasharray="7 5" />
          </g>

          {/* Pulse ring */}
          <circle cx={node.x} cy={node.y} r="60" fill="none"
            stroke={node.orange ? '#E87722' : '#1655C0'}
            strokeWidth="0.9" strokeOpacity="0.22">
            <animate attributeName="r"              values="60;80;60"   dur="4s" begin={`${i * 1}s`} repeatCount="indefinite" />
            <animate attributeName="stroke-opacity" values="0.22;0;0.22" dur="4s" begin={`${i * 1}s`} repeatCount="indefinite" />
          </circle>

          {/* Filled hexagon — large */}
          <polygon points={hex(node.x, node.y, 54)}
            fill={`url(#tn-fill-${node.orange ? 'o' : 'b'})`}
            stroke={node.orange ? 'rgba(255,175,90,0.55)' : 'rgba(80,140,255,0.45)'}
            strokeWidth="1.5"
            filter="url(#tn-glow)" />

          {/* Inner hex outline */}
          <polygon points={hex(node.x, node.y, 36)}
            fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="0.9" />

          {/* Center dot */}
          <circle cx={node.x} cy={node.y} r="5" fill="rgba(255,255,255,0.88)" />

          {/* Label */}
          <text x={node.x} y={node.y + 6}
            textAnchor="middle" fill="#fff"
            fontFamily="Oswald" fontSize="15" fontWeight="700" letterSpacing="0.5">
            {node.label}
          </text>

          {/* Sublabel */}
          <text
            x={node.x}
            y={node.id === 'top' ? node.y - 70 : node.y + 78}
            textAnchor="middle"
            fill={node.orange ? '#E87722' : 'rgba(110,165,255,0.88)'}
            fontFamily="Barlow Condensed" fontSize="12"
            fontWeight="700" letterSpacing="2.8">
            {node.sub}
          </text>
          <line
            x1={node.x - 32} y1={node.id === 'top' ? node.y - 64 : node.y + 83}
            x2={node.x + 32} y2={node.id === 'top' ? node.y - 64 : node.y + 83}
            stroke={node.orange ? 'rgba(232,119,34,0.4)' : 'rgba(22,85,192,0.4)'}
            strokeWidth="0.8" />
        </g>
      ))}
    </svg>
  )
}

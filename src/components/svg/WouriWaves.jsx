import React from 'react'

export default function WouriWaves({ opacity = 1 }) {
  return (
    <svg
      viewBox="0 0 1920 380"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        width: '100%', height: '45%', opacity, pointerEvents: 'none'
      }}
    >
      <defs>
        {/* Filtre brume sur la couche de surface */}
        <filter id="waveBrume" x="-5%" y="-20%" width="110%" height="150%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        {/* Dégradé profondeur eau */}
        <linearGradient id="waveDepth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#071228" stopOpacity="0" />
          <stop offset="100%" stopColor="#071228" stopOpacity="1" />
        </linearGradient>
      </defs>

      {/* Couche 1 — fond profond, très lente, opacité basse */}
      <path fill="#0d2a5e" fillOpacity="0.12">
        <animate
          attributeName="d"
          dur="14s"
          repeatCount="indefinite"
          values="
            M0,280 C480,240 960,320 1440,280 C1680,260 1800,290 1920,280 L1920,380 L0,380 Z;
            M0,280 C480,320 960,240 1440,280 C1680,300 1800,270 1920,280 L1920,380 L0,380 Z;
            M0,280 C480,240 960,320 1440,280 C1680,260 1800,290 1920,280 L1920,380 L0,380 Z
          "
        />
      </path>

      {/* Couche 2 — midground, amplitude large */}
      <path fill="#1655C0" fillOpacity="0.18">
        <animate
          attributeName="d"
          dur="11s"
          repeatCount="indefinite"
          values="
            M0,240 C320,180 640,300 960,240 C1280,180 1600,300 1920,240 L1920,380 L0,380 Z;
            M0,240 C320,300 640,180 960,240 C1280,300 1600,180 1920,240 L1920,380 L0,380 Z;
            M0,240 C320,180 640,300 960,240 C1280,180 1600,300 1920,240 L1920,380 L0,380 Z
          "
        />
      </path>

      {/* Couche 3 — rythme rapide, amplitude faible */}
      <path fill="#1655C0" fillOpacity="0.32">
        <animate
          attributeName="d"
          dur="7s"
          repeatCount="indefinite"
          values="
            M0,290 C240,270 480,310 720,290 C960,270 1200,310 1440,290 C1680,270 1800,300 1920,290 L1920,380 L0,380 Z;
            M0,290 C240,310 480,270 720,290 C960,310 1200,270 1440,290 C1680,310 1800,280 1920,290 L1920,380 L0,380 Z;
            M0,290 C240,270 480,310 720,290 C960,270 1200,310 1440,290 C1680,270 1800,300 1920,290 L1920,380 L0,380 Z
          "
        />
      </path>

      {/* Couche 4 — surface principale, opacité forte */}
      <path fill="#1655C0" fillOpacity="0.55" filter="url(#waveBrume)">
        <animate
          attributeName="d"
          dur="5s"
          repeatCount="indefinite"
          values="
            M0,320 C320,298 640,342 960,320 C1280,298 1600,342 1920,320 L1920,380 L0,380 Z;
            M0,320 C320,342 640,298 960,320 C1280,342 1600,298 1920,320 L1920,380 L0,380 Z;
            M0,320 C320,298 640,342 960,320 C1280,298 1600,342 1920,320 L1920,380 L0,380 Z
          "
        />
      </path>

      {/* Couche 5 — crête finale, opacité max */}
      <path fill="#1655C0" fillOpacity="0.72">
        <animate
          attributeName="d"
          dur="3.5s"
          repeatCount="indefinite"
          values="
            M0,345 C480,330 960,360 1440,345 C1680,338 1800,352 1920,345 L1920,380 L0,380 Z;
            M0,345 C480,360 960,330 1440,345 C1680,352 1800,338 1920,345 L1920,380 L0,380 Z;
            M0,345 C480,330 960,360 1440,345 C1680,338 1800,352 1920,345 L1920,380 L0,380 Z
          "
        />
      </path>

      {/* Reflets écume — petits ovales blancs animés */}
      {[
        { cx: 160,  cy: 326, rx: 18, ry: 4, begin: '0s' },
        { cx: 420,  cy: 318, rx: 14, ry: 3, begin: '0.7s' },
        { cx: 680,  cy: 332, rx: 22, ry: 4, begin: '1.4s' },
        { cx: 940,  cy: 322, rx: 16, ry: 3, begin: '0.3s' },
        { cx: 1200, cy: 335, rx: 20, ry: 4, begin: '1.1s' },
        { cx: 1460, cy: 320, rx: 12, ry: 3, begin: '0.9s' },
        { cx: 1720, cy: 330, rx: 18, ry: 4, begin: '0.5s' },
      ].map((r, i) => (
        <ellipse key={i} cx={r.cx} cy={r.cy} rx={r.rx} ry={r.ry} fill="#fff" opacity="0">
          <animate attributeName="opacity" values="0;0.28;0" dur="3s" begin={r.begin} repeatCount="indefinite" />
          <animate attributeName="cx" values={`${r.cx};${r.cx + 40};${r.cx}`} dur="3s" begin={r.begin} repeatCount="indefinite" />
        </ellipse>
      ))}

      {/* Voile de profondeur sur le bas */}
      <rect x="0" y="0" width="1920" height="380" fill="url(#waveDepth)" />
    </svg>
  )
}

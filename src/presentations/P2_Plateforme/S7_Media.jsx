import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

const FORMATS = [
  { angle: 0, label: 'ARTICLE', icon: 'doc' },
  { angle: 90, label: 'PODCAST', icon: 'audio' },
  { angle: 180, label: 'GALERIE', icon: 'image' },
  { angle: 270, label: 'VIDÉO', icon: 'play' }
]

const DEPTHS = [
  { label: 'EXPRESS', percent: 30, desc: '3 minutes — l\'essentiel' },
  { label: 'COMPLET', percent: 65, desc: '12 minutes — analyse approfondie' },
  { label: 'INTÉGRAL', percent: 95, desc: '30+ minutes — récit complet' }
]

function FormatIcon({ type, color = '#E87722' }) {
  if (type === 'doc') return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect x="6" y="3" width="16" height="22" stroke={color} strokeWidth="1.5" fill="none" />
      <line x1="10" y1="10" x2="18" y2="10" stroke={color} strokeWidth="1" />
      <line x1="10" y1="14" x2="18" y2="14" stroke={color} strokeWidth="1" />
      <line x1="10" y1="18" x2="16" y2="18" stroke={color} strokeWidth="1" />
    </svg>
  )
  if (type === 'audio') return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <circle cx="14" cy="14" r="10" stroke={color} strokeWidth="1.5" fill="none" />
      <line x1="10" y1="11" x2="10" y2="17" stroke={color} strokeWidth="2" />
      <line x1="14" y1="9" x2="14" y2="19" stroke={color} strokeWidth="2" />
      <line x1="18" y1="11" x2="18" y2="17" stroke={color} strokeWidth="2" />
    </svg>
  )
  if (type === 'image') return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect x="4" y="6" width="20" height="16" stroke={color} strokeWidth="1.5" fill="none" />
      <circle cx="10" cy="12" r="2" fill={color} />
      <path d="M4,18 L10,14 L16,18 L24,12" stroke={color} strokeWidth="1.5" fill="none" />
    </svg>
  )
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <circle cx="14" cy="14" r="11" stroke={color} strokeWidth="1.5" fill="none" />
      <polygon points="11,9 11,19 20,14" fill={color} />
    </svg>
  )
}

export default function S7_Media() {
  const cx = 250, cy = 220, r = 150
  return (
    <SlideLayout bg="white">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw',
        display: 'grid', gridTemplateColumns: '55% 45%', gap: 40 }}>

        {/* Diagramme orbite */}
        <div className="fade-up" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg viewBox="0 0 500 500" style={{ width: '100%', maxWidth: 500 }}>
            {/* Cercle orbite */}
            <circle cx={cx} cy={cy} r={r} stroke="#E87722" strokeWidth="1" strokeDasharray="4 4" fill="none"
              opacity="0.5" />

            {/* Sujet central */}
            <circle cx={cx} cy={cy} r="56" fill="#1655C0">
              <animate attributeName="r" values="56;60;56" dur="4s" repeatCount="indefinite" />
            </circle>
            <text x={cx} y={cy - 4} textAnchor="middle" fill="#fff"
              fontFamily="Oswald" fontSize="13" fontWeight="700">LE NGONDO</text>
            <text x={cx} y={cy + 14} textAnchor="middle" fill="#fff"
              fontFamily="Barlow Condensed" fontSize="11" opacity="0.85">SUJET CENTRAL</text>

            {/* Formats orbite */}
            {FORMATS.map((f, i) => {
              const rad = f.angle * Math.PI / 180
              const fx = cx + r * Math.cos(rad)
              const fy = cy + r * Math.sin(rad)
              return (
                <g key={f.label} opacity="0">
                  <animate attributeName="opacity" from="0" to="1"
                    begin={`${0.5 + i * 0.2}s`} dur="0.5s" fill="freeze" />
                  {/* Ligne SVG animée */}
                  <line x1={cx} y1={cy} x2={fx} y2={fy} stroke="#E87722" strokeWidth="1"
                    strokeDasharray={r} strokeDashoffset={r}>
                    <animate attributeName="stroke-dashoffset" from={r} to="0"
                      dur="1s" begin={`${0.6 + i * 0.2}s`} fill="freeze" />
                  </line>
                  <circle cx={fx} cy={fy} r="36" fill="#fff" stroke="#E87722" strokeWidth="1.5" />
                  <g transform={`translate(${fx - 14}, ${fy - 14})`}>
                    <FormatIcon type={f.icon} />
                  </g>
                  <text x={fx} y={fy + 60} textAnchor="middle" fill="#0d1b2e"
                    fontFamily="Oswald" fontSize="12" letterSpacing="1.5">
                    {f.label}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        {/* Droite */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div className="eyebrow fade-up">MÉDIA CULTUREL</div>
          <h2 className="oswald fade-up" style={{
            fontSize: 'clamp(1.6rem, 2.4vw, 2.4rem)', color: '#0d1b2e',
            marginTop: 16, lineHeight: 1.15, animationDelay: '0.2s'
          }}>
            Un article. Un podcast.<br />
            Une galerie. Une vidéo.<br />
            <span style={{ color: '#E87722' }}>Trois profondeurs de lecture.</span>
          </h2>

          <div style={{ marginTop: 32 }}>
            {DEPTHS.map((d, i) => (
              <div key={d.label} className="fade-up" style={{
                padding: '14px 0', borderBottom: '1px solid rgba(22,85,192,0.1)',
                animationDelay: `${0.8 + i * 0.2}s`
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
                    <circle cx="22" cy="22" r="18" stroke="#F5F7FA" strokeWidth="4" fill="none" />
                    <circle cx="22" cy="22" r="18" stroke="#E87722" strokeWidth="4" fill="none"
                      strokeLinecap="round" strokeDasharray="0 113.1"
                      transform="rotate(-90 22 22)">
                      <animate attributeName="stroke-dasharray"
                        from="0 113.1" to={`${d.percent * 1.131} 113.1`}
                        dur="1.5s" begin={`${1 + i * 0.2}s`}
                        fill="freeze" calcMode="spline"
                        keySplines="0.16 1 0.3 1" keyTimes="0;1" />
                    </circle>
                  </svg>
                  <div>
                    <div className="oswald" style={{ color: '#0d1b2e', fontSize: '1.05rem' }}>{d.label}</div>
                    <div style={{ color: 'rgba(13,27,46,0.65)', fontSize: '0.95rem' }}>{d.desc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideLayout>
  )
}
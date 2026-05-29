import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

const LIEUX = [
  { city: 'DOUALA',    country: 'Cameroun',      coord: '4.0511°N · 9.7679°E', note: 'ORIGINE',         km: null    },
  { city: 'PARIS',     country: 'France',         coord: '48.8566°N · 2.3522°E', note: '~40 000 SAWA',   km: '5 100 km' },
  { city: 'BRUXELLES', country: 'Belgique',       coord: '50.8503°N · 4.3517°E', note: '~12 000 SAWA',   km: '5 560 km' },
  { city: 'NEW YORK',  country: 'États-Unis',     coord: '40.7128°N · 74.0060°W', note: '~5 000 SAWA',   km: '9 213 km' },
]

export default function S6_PontCulturel() {
  return (
    <SlideLayout bg="dark">
      <div style={{ position: 'absolute', inset: 0, background: '#fff', zIndex: 0 }} />
      {/* Fond coupé diagonalement */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="junctionGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor="#071228" stopOpacity="1" />
            <stop offset="85%"  stopColor="#071228" stopOpacity="1" />
            <stop offset="100%" stopColor="#071228" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points="0,0 58,0 38,100 0,100" fill="#071228" />
        <polygon points="36,0 63,0 43,100 16,100" fill="url(#junctionGrad)" />
      </svg>

      {/* Ligne diagonale orange */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <filter id="lineGlow">
            <feGaussianBlur stdDeviation="0.8" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <line x1="58" y1="0" x2="38" y2="100" stroke="#E87722" strokeWidth="0.4"
          strokeDasharray="120" strokeDashoffset="120" vectorEffect="non-scaling-stroke"
          filter="url(#lineGlow)">
          <animate attributeName="stroke-dashoffset" from="120" to="0" dur="2s" fill="freeze" />
        </line>
        <line x1="59.5" y1="0" x2="39.5" y2="100" stroke="#E87722" strokeWidth="0.15"
          strokeOpacity="0.4" vectorEffect="non-scaling-stroke"
          strokeDasharray="120" strokeDashoffset="120">
          <animate attributeName="stroke-dashoffset" from="120" to="0" dur="2s" begin="0.15s" fill="freeze" />
        </line>
      </svg>

      {/* ── Gauche : heading ── */}
      <div style={{ position: 'absolute', left: '6vw', top: '50%', transform: 'translateY(-50%)',
        width: '45%', zIndex: 5 }}>
        <div className="eyebrow fade-up" style={{ color: '#E87722' }}>LE PONT CULTUREL</div>
        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(2rem, 3.8vw, 3.8rem)', marginTop: 20, lineHeight: 1.1,
          animationDelay: '0.2s'
        }}>
          <span style={{ color: '#fff' }}>Douala</span>
          <span style={{ color: '#E87722' }}> — </span>
          <span style={{ color: 'rgba(255,255,255,0.8)' }}>Paris</span>.<br />
          <span style={{ color: '#fff' }}>Wouri</span>
          <span style={{ color: '#E87722' }}> — </span>
          <span style={{ color: 'rgba(255,255,255,0.8)' }}>Seine</span>.<br />
          <span style={{ color: '#fff', fontSize: '0.65em' }}>Même peuple,</span><br />
          <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.65em' }}>même plateforme.</span>
        </h2>

        <p className="fade-up garamond" style={{
          marginTop: 28,
          fontSize: 'clamp(1rem, 1.4vw, 1.3rem)',
          fontStyle: 'italic', lineHeight: 1.7,
          color: 'rgba(255,255,255,0.5)',
          animationDelay: '0.8s'
        }}>
          "La mémoire d'un peuple n'a pas de frontières.<br />
          Elle voyage avec ses enfants."
        </p>
      </div>

      {/* ── Droite : coordonnées diaspora ── */}
      <div style={{
        position: 'absolute', right: '5vw', top: '50%', transform: 'translateY(-50%)',
        width: '34%', display: 'flex', flexDirection: 'column', gap: 14, zIndex: 5
      }}>
        {LIEUX.map((loc, i) => (
          <div key={loc.city} className="fade-up" style={{
            animationDelay: `${0.5 + i * 0.18}s`,
            borderLeft: loc.note === 'ORIGINE' ? '3px solid #E87722' : '1px solid rgba(13,27,46,0.18)',
            paddingLeft: 14,
            paddingBottom: 14,
            borderBottom: i < LIEUX.length - 1 ? '1px solid rgba(13,27,46,0.08)' : 'none'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div className="oswald" style={{
                fontSize: '1.05rem', letterSpacing: '0.06em',
                color: loc.note === 'ORIGINE' ? '#E87722' : '#0d1b2e'
              }}>
                {loc.city}
              </div>
              {loc.km && (
                <div style={{
                  fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
                  fontSize: '0.7rem', letterSpacing: '0.1em', color: 'rgba(13,27,46,0.3)',
                  textTransform: 'uppercase'
                }}>
                  {loc.km}
                </div>
              )}
            </div>
            <div style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: '0.72rem', color: 'rgba(13,27,46,0.38)',
              letterSpacing: '0.04em', marginTop: 2, fontVariantNumeric: 'tabular-nums'
            }}>
              {loc.coord}
            </div>
            <div style={{
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
              fontSize: '0.68rem', letterSpacing: '0.14em',
              color: loc.note === 'ORIGINE' ? '#E87722' : 'rgba(13,27,46,0.28)',
              textTransform: 'uppercase', marginTop: 3
            }}>
              {loc.note}
            </div>
          </div>
        ))}
      </div>
    </SlideLayout>
  )
}

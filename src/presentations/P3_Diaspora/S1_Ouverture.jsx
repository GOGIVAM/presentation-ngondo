import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'
import logoNgondo from '../../assets/logo-ngondo.png'

const SOMMAIRE = [
  { num: '01', title: 'Vitrine institutionnelle', sub: 'Communiqués infalsifiables & sceau cryptographique' },
  { num: '02', title: 'Identité visuelle', sub: 'Système de design Oswald / Barlow / couleurs Sawa' },
  { num: '03', title: 'Encyclopédie Sawa', sub: '50 entrées validées, contrôle éditorial total' },
  { num: '04', title: 'Musée digital', sub: '3 galeries immersives, accès mondial sans visa' },
  { num: '05', title: 'Média culturel', sub: 'Articles, podcasts, galeries — 3 profondeurs' },
  { num: '06', title: 'Architecture & économie', sub: 'Stack AWS, 6 sources de revenus' },
]

function mollweide(lat, lon, cx = 400, cy = 200, rx = 390, ry = 195) {
  const latRad = (lat * Math.PI) / 180
  const lonRad = (lon * Math.PI) / 180
  let theta = latRad
  for (let i = 0; i < 10; i++) {
    theta = theta - (2 * theta + Math.sin(2 * theta) - Math.PI * Math.sin(latRad)) / (4 * Math.cos(theta) * Math.cos(theta) + 2)
  }
  const x = cx + (rx * 2 / Math.PI) * lonRad * Math.cos(theta)
  const y = cy - ry * Math.sin(theta)
  return { x, y }
}

const DESTINATIONS = [
  { city: 'LIBREVILLE',  lat:  0.39,  lon:  9.45  },
  { city: 'ABIDJAN',     lat:  5.36,  lon: -4.01  },
  { city: 'PARIS',       lat: 48.86,  lon:  2.35  },
  { city: 'GENÈVE',      lat: 46.20,  lon:  6.14  },
  { city: 'MADRID',      lat: 40.42,  lon: -3.70  },
  { city: 'BRUXELLES',   lat: 50.85,  lon:  4.35  },
  { city: 'LONDRES',     lat: 51.51,  lon: -0.13  },
  { city: 'BERLIN',      lat: 52.52,  lon: 13.41  },
  { city: 'MONTRÉAL',    lat: 45.50,  lon: -73.57 },
  { city: 'NEW YORK',    lat: 40.71,  lon: -74.01 },
  { city: 'WASHINGTON',  lat: 38.91,  lon: -77.04 },
]

const DOUALA = mollweide(4.05, 9.77)

const CONTINENTS = [
  { d: 'M390,178 L398,172 L410,168 L420,170 L428,178 L432,188 L430,202 L426,216 L420,228 L415,238 L410,244 L404,240 L398,230 L392,218 L386,205 L384,192 Z', },
  { d: 'M370,148 L380,140 L396,136 L410,138 L420,142 L422,150 L416,158 L406,162 L394,162 L382,158 L372,154 Z', },
  { d: 'M420,130 L450,118 L490,112 L530,116 L560,124 L570,136 L565,150 L550,162 L525,168 L500,170 L475,168 L455,162 L438,154 L424,144 Z', },
  { d: 'M180,118 L220,110 L255,112 L278,124 L285,138 L280,154 L265,164 L245,170 L220,170 L198,164 L180,154 L168,140 L170,126 Z', },
  { d: 'M240,178 L260,172 L278,174 L288,186 L290,202 L285,220 L274,234 L260,242 L246,240 L234,230 L226,216 L224,200 L228,186 Z', },
  { d: 'M510,204 L528,198 L546,200 L556,210 L554,224 L540,230 L522,228 L510,220 L506,210 Z', },
  { d: 'M200,272 L300,268 L400,266 L500,268 L600,272 L600,282 L400,286 L200,282 Z', },
]

function arcPath(x1, y1, x2, y2) {
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2
  const dist = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2)
  const curve = dist * 0.22
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy)
  const cpx = mx - (dy / len) * curve
  const cpy = my + (dx / len) * curve - curve * 0.3
  return `M ${x1} ${y1} Q ${cpx} ${cpy} ${x2} ${y2}`
}

function WorldMap() {
  const meridians = [-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150]
  const parallels = [-60, -30, 0, 30, 60]

  return (
    <svg viewBox="0 0 800 400" style={{ width: '100%', height: '100%', overflow: 'visible' }} aria-hidden="true">
      <defs>
        <filter id="arcGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="dotGlow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="globeGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#0d2440" stopOpacity="0.3" />
          <stop offset="80%"  stopColor="#071228" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#071228" stopOpacity="0.95" />
        </radialGradient>
        <clipPath id="mollweideClip">
          <ellipse cx="400" cy="200" rx="390" ry="195" />
        </clipPath>
      </defs>

      {/* Fond océan */}
      <ellipse cx="400" cy="200" rx="390" ry="195" fill="#071d36" />

      {/* Graticules */}
      <g clipPath="url(#mollweideClip)" opacity="0.18">
        {meridians.map(lon => {
          const pts = []
          for (let lat = -88; lat <= 88; lat += 4) pts.push(mollweide(lat, lon))
          const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
          return <path key={lon} d={d} stroke="#3a6080" strokeWidth="0.5" fill="none" />
        })}
        {parallels.map(lat => {
          const pts = []
          for (let lon = -180; lon <= 180; lon += 5) pts.push(mollweide(lat, lon))
          const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
          return <path key={lat} d={d} stroke="#3a6080" strokeWidth="0.5" fill="none" />
        })}
        {(() => {
          const pts = []
          for (let lon = -180; lon <= 180; lon += 3) pts.push(mollweide(0, lon))
          const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
          return <path d={d} stroke="#4a7090" strokeWidth="0.9" fill="none" />
        })()}
      </g>

      {/* Continents */}
      <g clipPath="url(#mollweideClip)">
        {CONTINENTS.map((c, i) => (
          <path key={i} d={c.d} fill="#1a3a5c" stroke="#2a5070" strokeWidth="0.8" />
        ))}
      </g>

      {/* Vignette bord */}
      <ellipse cx="400" cy="200" rx="390" ry="195" fill="url(#globeGrad)" />
      <ellipse cx="400" cy="200" rx="390" ry="195"
        fill="none" stroke="rgba(232,119,34,0.25)" strokeWidth="1.5" />

      {/* Arcs statiques depuis Douala */}
      <g clipPath="url(#mollweideClip)">
        {DESTINATIONS.map((dest, i) => {
          const pt = mollweide(dest.lat, dest.lon)
          const path = arcPath(DOUALA.x, DOUALA.y, pt.x, pt.y)
          return (
            <g key={dest.city}>
              <path
                d={path}
                fill="none"
                stroke="#E87722"
                strokeWidth="1.2"
                strokeOpacity="0.5"
                filter="url(#arcGlow)"
              />
              {/* Reflet fin */}
              <path
                d={path}
                fill="none"
                stroke="#ffb870"
                strokeWidth="0.4"
                strokeOpacity="0.3"
              />
            </g>
          )
        })}
      </g>

      {/* Points destinations */}
      {DESTINATIONS.map((dest) => {
        const pt = mollweide(dest.lat, dest.lon)
        return (
          <g key={dest.city} filter="url(#dotGlow)">
            <circle cx={pt.x} cy={pt.y} r="5"   fill="#E87722" fillOpacity="0.15" />
            <circle cx={pt.x} cy={pt.y} r="2.5" fill="#E87722" fillOpacity="0.7" />
            <circle cx={pt.x} cy={pt.y} r="1.2" fill="#fff"    fillOpacity="0.9" />
          </g>
        )
      })}

      {/* Point Douala — origine */}
      <g filter="url(#dotGlow)">
        <circle cx={DOUALA.x} cy={DOUALA.y} r="10"  fill="#E87722" fillOpacity="0.12" />
        <circle cx={DOUALA.x} cy={DOUALA.y} r="6"   fill="#E87722" fillOpacity="0.25" />
        <circle cx={DOUALA.x} cy={DOUALA.y} r="3.5" fill="#E87722" fillOpacity="0.9" />
        <circle cx={DOUALA.x} cy={DOUALA.y} r="1.5" fill="#fff" />
        <circle cx={DOUALA.x} cy={DOUALA.y} r="8"   fill="none"
          stroke="#E87722" strokeWidth="1" strokeOpacity="0.5"
          style={{ animation: 'pulse 2.2s ease-out infinite' }}
        />
      </g>

      <text x={DOUALA.x + 12} y={DOUALA.y + 4}
        fontFamily="'Barlow Condensed', sans-serif" fontWeight="700"
        fontSize="9" fill="#E87722" letterSpacing="0.1em">
        DOUALA
      </text>

      <style>{`
        @keyframes pulse {
          0%   { r: 6;  opacity: 0.8; }
          100% { r: 16; opacity: 0;   }
        }
      `}</style>
    </svg>
  )
}

export default function S1_Ouverture() {
  return (
    <SlideLayout bg="dark">

      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        opacity: 0.55,
        padding: '2vh 3vw'
      }}>
        <WorldMap />
      </div>

      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, transparent 30%, rgba(7,18,40,0.65) 80%, rgba(7,18,40,0.92) 100%)',
        pointerEvents: 'none'
      }} />

      <div style={{
        position: 'absolute', inset: 0, padding: '5vh 6vw',
        display: 'grid', gridTemplateColumns: '45% 55%', gap: '5vw',
        alignItems: 'center'
      }}>
        {/* Colonne gauche */}
        <div>
          <div className="fade-up" style={{
            background: '#FFFFFF', borderRadius: 8, padding: 10,
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <img src={logoNgondo} alt="Ngondo" style={{ width: 120, display: 'block' }} />
          </div>

          <div className="oswald fade-up" style={{
            fontSize: 'clamp(3.5rem, 6.5vw, 6.5rem)', color: '#E87722',
            marginTop: 24, lineHeight: 0.95, letterSpacing: '-0.01em',
            animationDelay: '0.3s'
          }}>
            NGONDO<br />.CM
          </div>

          <p className="fade-up" style={{
            color: 'rgba(255,255,255,0.65)', marginTop: 24,
            fontSize: 'clamp(0.9rem, 1.3vw, 1.2rem)',
            lineHeight: 1.5, maxWidth: 420, animationDelay: '0.6s',
            fontFamily: "'Barlow Condensed', sans-serif"
          }}>
            L'institution millénaire devient la référence numérique de toute l'Afrique centrale.
          </p>

          <div className="fade-up" style={{ marginTop: 36, animationDelay: '0.9s' }}>
            <span style={{
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
              fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.3)'
            }}>
              PROJET 2 — SITE INSTITUTIONNEL
            </span>
          </div>
        </div>

        {/* Colonne droite — sommaire */}
        <div className="fade-up" style={{ animationDelay: '0.4s' }}>
          <div style={{
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: '0.65rem', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.3)', marginBottom: 20
          }}>
            SOMMAIRE
          </div>

          {SOMMAIRE.map((s, i) => (
            <div key={s.num} className="fade-up" style={{
              display: 'grid', gridTemplateColumns: '2.5rem 1fr',
              gap: 12, padding: '12px 0',
              borderBottom: '1px solid rgba(255,255,255,0.07)',
              animationDelay: `${0.5 + i * 0.1}s`
            }}>
              <div style={{
                fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
                fontSize: '0.75rem', letterSpacing: '0.1em',
                color: '#E87722', paddingTop: 2
              }}>
                {s.num}
              </div>
              <div>
                <div className="oswald" style={{
                  color: '#fff', fontSize: '0.95rem', letterSpacing: '0.06em'
                }}>
                  {s.title.toUpperCase()}
                </div>
                <div style={{
                  color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', marginTop: 2,
                  fontFamily: "'Barlow Condensed', sans-serif"
                }}>
                  {s.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideLayout>
  )
}
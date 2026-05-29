import React, { useState, useEffect, useRef, useCallback } from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'
import imgDeido from '../../assets/images/deido.jpg'

const LIEUX = [
  { city: 'DOUALA',      country: 'Cameroun',         coord: '4.0511°N · 9.7679°E',   note: 'ORIGINE',         km: null,         origin: true  },
  { city: 'LIBREVILLE',  country: 'Gabon',             coord: '0.3901°N · 9.4544°E',   note: '~20 000 SAWA',    km: '420 km'                    },
  { city: 'ABIDJAN',     country: "Côte d'Ivoire",     coord: '5.3600°N · 4.0083°W',   note: '~15 000 SAWA',    km: '1 800 km'                  },
  { city: 'PARIS',       country: 'France',            coord: '48.8566°N · 2.3522°E',  note: '~40 000 SAWA',    km: '5 100 km'                  },
  { city: 'GENÈVE',      country: 'Suisse',            coord: '46.2044°N · 6.1432°E',  note: '~4 500 SAWA',     km: '5 185 km'                  },
  { city: 'MADRID',      country: 'Espagne',           coord: '40.4168°N · 3.7038°W',  note: '~2 000 SAWA',     km: '5 140 km'                  },
  { city: 'BRUXELLES',   country: 'Belgique',          coord: '50.8503°N · 4.3517°E',  note: '~12 000 SAWA',    km: '5 560 km'                  },
  { city: 'LONDRES',     country: 'Royaume-Uni',       coord: '51.5074°N · 0.1278°W',  note: '~7 000 SAWA',     km: '5 930 km'                  },
  { city: 'BERLIN',      country: 'Allemagne',         coord: '52.5200°N · 13.4050°E', note: '~1 800 SAWA',     km: '5 485 km'                  },
  { city: 'MONTRÉAL',    country: 'Canada',            coord: '45.5017°N · 73.5673°W', note: '~8 000 SAWA',     km: '8 280 km'                  },
  { city: 'NEW YORK',    country: 'États-Unis',        coord: '40.7128°N · 74.0060°W', note: '~5 000 SAWA',     km: '9 213 km'                  },
  { city: 'WASHINGTON',  country: 'États-Unis',        coord: '38.9072°N · 77.0369°W', note: '~3 500 SAWA',     km: '9 380 km'                  },
]

const INTERVAL = 3000

export default function S6_PontCulturel() {
  const [active, setActive] = useState(0)
  const [paused, setPaused]  = useState(false)
  const timerRef = useRef(null)

  const restart = useCallback(() => {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(
      () => setActive(a => (a + 1) % LIEUX.length),
      INTERVAL
    )
  }, [])

  useEffect(() => {
    if (!paused) restart()
    return () => clearInterval(timerRef.current)
  }, [paused, restart])

  const go = (dir) => {
    setActive(a => (a + dir + LIEUX.length) % LIEUX.length)
    setPaused(true)
    clearInterval(timerRef.current)
    clearTimeout(timerRef._resume)
    timerRef._resume = setTimeout(() => setPaused(false), 6000)
  }

  const loc = LIEUX[active]

  return (
    <SlideLayout bg="dark">

      {/* ── Image de fond — couvre tout depuis la diagonale ── */}
      <div style={{
        position: 'absolute',
        top: 0, bottom: 0,
        left: '36%',
        right: 0,
        zIndex: 0,
        overflow: 'hidden'
      }}>
        <img src={imgDeido} alt="Deïdo — quartier Sawa de Douala"
          style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%',
            objectFit: 'cover', objectPosition: 'center',
            opacity: 0.28
          }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'rgba(7,18,40,0.15)'
        }} />
      </div>

      {/* ── SVG sombre gauche — par-dessus l'image ── */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}>
        <svg style={{ width: '100%', height: '100%' }}
          viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="pc-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"   stopColor="#071228" stopOpacity="1" />
              <stop offset="85%"  stopColor="#071228" stopOpacity="1" />
              <stop offset="100%" stopColor="#071228" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points="0,0 58,0 38,100 0,100" fill="#071228" />
          <polygon points="36,0 63,0 43,100 16,100" fill="url(#pc-grad)" />
        </svg>
      </div>

      {/* ── Ligne orange diagonale ── */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 2, pointerEvents: 'none' }}
        viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <filter id="pc-glow">
            <feGaussianBlur stdDeviation="0.8" result="b" />
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <line x1="58" y1="0" x2="38" y2="100" stroke="#E87722" strokeWidth="0.4"
          strokeDasharray="120" strokeDashoffset="120" vectorEffect="non-scaling-stroke"
          filter="url(#pc-glow)">
          <animate attributeName="stroke-dashoffset" from="120" to="0" dur="2s" fill="freeze" />
        </line>
        <line x1="59.5" y1="0" x2="39.5" y2="100" stroke="#E87722" strokeWidth="0.15"
          strokeOpacity="0.4" vectorEffect="non-scaling-stroke"
          strokeDasharray="120" strokeDashoffset="120">
          <animate attributeName="stroke-dashoffset" from="120" to="0" dur="2s" begin="0.15s" fill="freeze" />
        </line>
      </svg>

      {/* ── Gauche : heading ── */}
      <div style={{
        position: 'absolute', left: '6vw', top: '50%', transform: 'translateY(-50%)',
        width: '43%', zIndex: 5
      }}>
        <div className="eyebrow fade-up" style={{ color: '#E87722' }}>LE PONT CULTUREL</div>
        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(2.2rem, 4vw, 4.2rem)', marginTop: 20, lineHeight: 1.08,
          animationDelay: '0.2s'
        }}>
          <span style={{ color: '#fff' }}>Douala</span>
          <span style={{ color: '#E87722' }}> — </span>
          <span style={{ color: 'rgba(255,255,255,0.8)' }}>Paris</span>.<br />
          <span style={{ color: '#fff' }}>Wouri</span>
          <span style={{ color: '#E87722' }}> — </span>
          <span style={{ color: 'rgba(255,255,255,0.8)' }}>Seine</span>.<br />
          <span style={{ color: '#fff', fontSize: '0.62em' }}>Même peuple,</span><br />
          <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.62em' }}>même plateforme.</span>
        </h2>

        <p className="fade-up garamond" style={{
          marginTop: 28, fontSize: 'clamp(1rem, 1.4vw, 1.3rem)',
          fontStyle: 'italic', lineHeight: 1.7,
          color: 'rgba(255,255,255,0.45)', animationDelay: '0.8s'
        }}>
          "La mémoire d'un peuple n'a pas de frontières.<br />
          Elle voyage avec ses enfants."
        </p>

        <div className="fade-up" style={{
          marginTop: 32, animationDelay: '1.1s',
          display: 'flex', alignItems: 'center', gap: 12
        }}>
          <div style={{ width: 28, height: 1, background: '#E87722', opacity: 0.5 }} />
          <span style={{
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.28)'
          }}>
            {LIEUX.length - 1} villes · 5 continents · ~2M Sawa
          </span>
        </div>
      </div>

      {/* ── Droite : carousel — part depuis la diagonale ── */}
      <div style={{
        position: 'absolute',
        left: '36%',
        right: 0,
        top: 0, bottom: 0,
        zIndex: 4,
        overflow: 'hidden'
      }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}>

        {/* Overlay pour lisibilité du texte */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(7,18,40,0.72) 0%, rgba(7,18,40,0.50) 100%)'
        }} />

        {/* Contenu carousel — padding-left pousse le texte après la diagonale */}
        <div style={{
          position: 'relative', zIndex: 1,
          height: '100%', display: 'flex', flexDirection: 'column',
          justifyContent: 'center',
          padding: '5vh 5vw 5vh 28%'
        }}>

          {/* Ville active */}
          <div key={active} style={{
            animation: 'pcSlideIn 0.35s ease both'
          }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              marginBottom: 14
            }}>
              {loc.origin ? (
                <span style={{
                  fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
                  fontSize: '0.65rem', letterSpacing: '0.22em', textTransform: 'uppercase',
                  color: '#E87722', border: '1px solid rgba(232,119,34,0.4)',
                  padding: '3px 10px'
                }}>ORIGINE</span>
              ) : (
                <>
                  <span style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.45)'
                  }}>{loc.country}</span>
                  <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.7rem' }}>·</span>
                  <span style={{
                    fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
                    fontSize: '0.65rem', letterSpacing: '0.14em', textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.28)'
                  }}>{loc.km}</span>
                </>
              )}
            </div>

            <div className="oswald" style={{
              fontSize: 'clamp(2.8rem, 5vw, 5rem)',
              color: loc.origin ? '#E87722' : '#fff',
              lineHeight: 0.95, letterSpacing: '-0.02em',
              marginBottom: 16
            }}>
              {loc.city}
            </div>

            <div style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: '0.82rem', color: 'rgba(255,255,255,0.40)',
              letterSpacing: '0.06em', fontVariantNumeric: 'tabular-nums',
              marginBottom: 12
            }}>
              {loc.coord}
            </div>

            {!loc.origin && (
              <div style={{
                display: 'inline-block',
                fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
                fontSize: '1rem', letterSpacing: '0.08em', textTransform: 'uppercase',
                color: '#E87722', borderBottom: '1px solid rgba(232,119,34,0.35)',
                paddingBottom: 2
              }}>
                {loc.note}
              </div>
            )}
          </div>

          <div style={{
            width: 48, height: 1, background: 'rgba(255,255,255,0.12)',
            margin: '24px 0'
          }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[1, 2].map(offset => {
              const idx = (active + offset) % LIEUX.length
              const next = LIEUX[idx]
              return (
                <div key={idx} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  cursor: 'pointer', opacity: 0.4 + (0.2 / offset),
                  transition: 'opacity 0.2s',
                  borderLeft: '2px solid rgba(255,255,255,0.10)',
                  paddingLeft: 12
                }}
                  onClick={() => go(offset)}>
                  <div>
                    <div className="oswald" style={{
                      fontSize: 'clamp(1rem, 1.8vw, 1.5rem)', color: '#fff',
                      letterSpacing: '0.02em', lineHeight: 1
                    }}>{next.city}</div>
                    <div style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)',
                      marginTop: 3, letterSpacing: '0.06em'
                    }}>{next.country}</div>
                  </div>
                  {next.km && (
                    <div style={{
                      fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
                      fontSize: '0.65rem', letterSpacing: '0.1em',
                      color: 'rgba(255,255,255,0.22)', textTransform: 'uppercase'
                    }}>{next.km}</div>
                  )}
                </div>
              )
            })}
          </div>

          <div style={{
            marginTop: 28, display: 'flex', alignItems: 'center', gap: 16
          }}>
            <button onClick={() => go(-1)} style={{
              width: 32, height: 32, borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.18)',
              color: 'rgba(255,255,255,0.55)', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.18s', flexShrink: 0
            }} aria-label="Ville précédente">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M7.5 2L3.5 6L7.5 10" stroke="currentColor" strokeWidth="1.5"
                  strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', flex: 1 }}>
              {LIEUX.map((_, i) => (
                <button key={i} onClick={() => { setActive(i); setPaused(true) }}
                  style={{
                    width: i === active ? 18 : 5, height: 5, borderRadius: 3,
                    background: i === active ? '#E87722' : 'rgba(255,255,255,0.22)',
                    transition: 'all 0.3s', cursor: 'pointer', padding: 0
                  }}
                  aria-label={LIEUX[i].city}
                />
              ))}
            </div>

            <button onClick={() => go(1)} style={{
              width: 32, height: 32, borderRadius: '50%',
              border: '1px solid rgba(232,119,34,0.45)',
              color: '#E87722', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.18s', flexShrink: 0
            }} aria-label="Ville suivante">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M4.5 2L8.5 6L4.5 10" stroke="currentColor" strokeWidth="1.5"
                  strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          {!paused && (
            <div style={{
              marginTop: 12, height: 2, background: 'rgba(255,255,255,0.08)',
              borderRadius: 1, overflow: 'hidden'
            }}>
              <div key={active} style={{
                height: '100%', background: '#E87722', borderRadius: 1,
                animation: `pcProgress ${INTERVAL}ms linear forwards`
              }} />
            </div>
          )}
        </div>
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes pcSlideIn {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
        @keyframes pcProgress {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>

    </SlideLayout>
  )
}
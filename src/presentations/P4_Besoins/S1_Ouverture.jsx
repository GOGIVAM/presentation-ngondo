import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

export default function S1_Ouverture() {
  return (
    <SlideLayout bg="dark">
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: '6vh 8vw' }}>

        <div className="eyebrow fade-up" style={{ color: '#E87722' }}>P4 — POUR CONCRÉTISER</div>

        <h1 className="oswald fade-up" style={{
          fontSize: 'clamp(3rem, 6vw, 7rem)', color: '#fff',
          lineHeight: 1.0, marginTop: 24, animationDelay: '0.2s',
          letterSpacing: '-0.02em'
        }}>
          Deux phases.<br />
          <span style={{ color: '#E87722' }}>Un chantier.</span>
        </h1>

        <p className="fade-up" style={{
          color: 'rgba(255,255,255,0.55)', marginTop: 28,
          fontSize: 'clamp(0.95rem, 1.3vw, 1.2rem)',
          fontFamily: "'Barlow Condensed', sans-serif",
          lineHeight: 1.65, maxWidth: 560, animationDelay: '0.5s'
        }}>
          Avant la plateforme, il y a la mémoire à collecter.<br />
          Avant la mémoire collectée, il y a les profils à réunir.<br />
          Ce chapitre identifie les besoins — sans engagements chiffrés.
        </p>

        {/* Timeline horizontale */}
        <div className="fade-up" style={{
          marginTop: 56, display: 'flex', alignItems: 'flex-start', gap: 0,
          animationDelay: '0.9s', maxWidth: 680
        }}>
          {[
            { num: '01', label: 'COLLECTE', sub: 'Terrain · Archives · Témoignages', color: '#E87722' },
            { num: '02', label: 'DÉVELOPPEMENT', sub: 'Plateforme · Mobile · Administration', color: '#1655C0' },
          ].map((phase, i) => (
            <React.Fragment key={phase.num}>
              <div style={{ flex: 1 }}>
                <div className="oswald" style={{
                  fontSize: '3rem', color: phase.color, opacity: 0.22,
                  lineHeight: 1, letterSpacing: '-0.02em'
                }}>{phase.num}</div>
                <div className="oswald" style={{
                  fontSize: '1.1rem', color: phase.color,
                  letterSpacing: '0.08em', marginTop: 4
                }}>{phase.label}</div>
                <div style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: '0.82rem', color: 'rgba(255,255,255,0.38)',
                  marginTop: 6, letterSpacing: '0.04em'
                }}>{phase.sub}</div>
              </div>
              {i === 0 && (
                <div style={{
                  width: 40, display: 'flex', alignItems: 'center',
                  paddingTop: 44, flexShrink: 0
                }}>
                  <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.15)' }} />
                  <svg width="8" height="8" viewBox="0 0 8 8" style={{ marginLeft: 2 }}>
                    <path d="M0 4L8 4M5 1L8 4L5 7" stroke="rgba(255,255,255,0.3)"
                      strokeWidth="1.2" fill="none" strokeLinecap="round" />
                  </svg>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Badge bas */}
        <div className="fade-up" style={{
          marginTop: 48, animationDelay: '1.4s',
          display: 'inline-flex', alignItems: 'center', gap: 10,
          padding: '8px 20px',
          border: '1px solid rgba(232,119,34,0.22)',
          width: 'fit-content'
        }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#E87722' }} />
          <span style={{
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.4)'
          }}>Aucun engagement financier dans ce chapitre</span>
        </div>
      </div>
    </SlideLayout>
  )
}

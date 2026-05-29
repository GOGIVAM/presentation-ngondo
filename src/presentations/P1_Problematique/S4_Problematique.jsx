import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

const pillars = ['SAUVEGARDER', 'VALORISER', 'TRANSMETTRE']

export default function S4_Problematique() {
  return (
    <SlideLayout bg="white">
      {/* Numéro fantôme — repère muséal */}
      <div aria-hidden="true" style={{
        position: 'absolute', left: '-1vw', top: '50%',
        transform: 'translateY(-55%)',
        fontFamily: "'Oswald', sans-serif", fontWeight: 700,
        fontSize: 'clamp(14rem, 26vw, 28rem)', color: '#1655C0',
        opacity: 0.04, lineHeight: 1, letterSpacing: '-0.04em',
        pointerEvents: 'none', userSelect: 'none', zIndex: 0
      }}>
        01
      </div>

      <div style={{
        position: 'absolute', inset: 0,
        display: 'grid', gridTemplateColumns: '28% 72%',
        padding: '5vh 6vw', alignItems: 'center', zIndex: 1
      }}>
        {/* Colonne gauche — repère éditorial */}
        <div className="fade-in" style={{ animationDelay: '0.1s' }}>
          <div style={{
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'rgba(13,27,46,0.3)', lineHeight: 1.8
          }}>
            PROBLÉMATIQUE<br />CENTRALE — N°01
          </div>
          <svg style={{ marginTop: 28, display: 'block' }}
            width="2" height="100" viewBox="0 0 2 100" aria-hidden="true">
            <line x1="1" y1="0" x2="1" y2="100" stroke="#E87722" strokeWidth="2"
              strokeDasharray="100" strokeDashoffset="100">
              <animate attributeName="stroke-dashoffset" from="100" to="0"
                dur="1.4s" begin="0.4s" fill="freeze" />
            </line>
          </svg>
        </div>

        {/* Colonne droite — la question */}
        <div>
          <h1 className="oswald fade-up" style={{
            fontSize: 'clamp(2.2rem, 3.8vw, 3.8rem)', color: '#0d1b2e',
            lineHeight: 1.2, letterSpacing: '-0.01em', fontWeight: 700,
            animationDelay: '0.3s', margin: 0
          }}>
            Comment une institution pluriséculaire prend-elle le{' '}
            <span style={{ position: 'relative', display: 'inline-block' }}>
              <em className="garamond" style={{ fontStyle: 'italic', fontWeight: 400 }}>contrôle</em>
              <svg style={{ position: 'absolute', left: 0, bottom: -6, width: '100%', height: 6 }}
                viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden="true">
                <line x1="0" y1="3" x2="100" y2="3" stroke="#E87722" strokeWidth="3"
                  strokeDasharray="100" strokeDashoffset="100">
                  <animate attributeName="stroke-dashoffset" from="100" to="0"
                    dur="1.2s" begin="1s" fill="freeze" />
                </line>
              </svg>
            </span>
            {' '}de son propre récit numérique — sans trahir ce qui la rend{' '}
            <em className="garamond" style={{
              fontStyle: 'italic', fontWeight: 400, color: '#1655C0'
            }}>sacrée</em> ?
          </h1>
        </div>
      </div>

      {/* Piliers — bande inférieure */}
      <div className="fade-up" style={{
        position: 'absolute', bottom: 56, left: '6vw', right: '6vw',
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
        borderTop: '2px solid rgba(22,85,192,0.18)',
        animationDelay: '1.6s'
      }}>
        {pillars.map((p, i) => (
          <div key={p} style={{
            padding: '18px 0',
            borderRight: i < pillars.length - 1 ? '1px solid rgba(22,85,192,0.12)' : 'none',
            paddingLeft: i > 0 ? 32 : 0
          }}>
            <div style={{
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
              fontSize: '0.75rem', letterSpacing: '0.22em', textTransform: 'uppercase',
              color: 'rgba(13,27,46,0.35)', marginBottom: 8
            }}>
              0{i + 1}
            </div>
            <div className="oswald" style={{
              fontSize: '1.2rem', color: '#1655C0', letterSpacing: '0.1em'
            }}>
              {p}
            </div>
          </div>
        ))}
      </div>
    </SlideLayout>
  )
}

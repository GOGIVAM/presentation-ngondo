import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'
import WouriWaves from '../../components/svg/WouriWaves.jsx'

export default function S8_Cloture() {
  return (
    <SlideLayout bg="dark" showLogo logoOpacity={0.3}>
      <WouriWaves opacity={0.15} />
      <div style={{ position: 'absolute', inset: 0, padding: '0 8vw',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', zIndex: 5 }}>

        <div className="eyebrow fade-up" style={{ color: 'rgba(255,255,255,0.4)' }}>
          CLÔTURE — PRÉSENTATION I / 3
        </div>

        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(1.8rem, 3vw, 3rem)', color: 'rgba(255,255,255,0.5)',
          marginTop: 28, lineHeight: 1.15, animationDelay: '0.2s', maxWidth: '85%',
          fontWeight: 700, letterSpacing: '0.02em'
        }}>
          L'urgence n'est pas technologique.
        </h2>

        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(3.5rem, 6.5vw, 6.5rem)', color: '#E87722',
          marginTop: 8, lineHeight: 1.0, letterSpacing: '-0.01em',
          animationDelay: '0.7s', maxWidth: '90%'
        }}>
          L'urgence est<br />culturelle.
        </h2>

        <p className="fade-up" style={{
          marginTop: 48, fontSize: '1.25rem', color: 'rgba(255,255,255,0.7)',
          maxWidth: 620, lineHeight: 1.6, animationDelay: '1.2s'
        }}>
          Nous avons les outils. Nous avons la vision. Nous avons l'équipe.<br />
          Il nous faut <span style={{ color: '#fff' }}>la décision</span>.
        </p>

        <div className="fade-up" style={{
          marginTop: 56, animationDelay: '1.8s',
          display: 'flex', alignItems: 'center', gap: 16
        }}>
          <svg width="24" height="2" viewBox="0 0 24 2" aria-hidden="true">
            <line x1="0" y1="1" x2="24" y2="1" stroke="#E87722" strokeWidth="1.5" />
          </svg>
          <span style={{
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: '0.75rem', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.4)'
          }}>
            PRÉSENTATION II — NGONDO.CM
          </span>
        </div>
      </div>
    </SlideLayout>
  )
}
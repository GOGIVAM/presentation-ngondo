import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'
import WouriWaves from '../../components/svg/WouriWaves.jsx'
import logoNgondo from '../../assets/logo-ngondo.png'

export default function S10_Cloture() {
  return (
    <SlideLayout bg="dark">
      <WouriWaves opacity={0.2} />
      <div style={{ position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        padding: '0 6vw', zIndex: 5 }}>
        <div className="fade-up"
          style={{
            background: '#FFFFFF',
            borderRadius: 8,
            padding: 12,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <img src={logoNgondo} alt="Ngondo"
            style={{ width: 176, opacity: 0.9, display: 'block' }} />
        </div>

        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(2.8rem, 5.5vw, 5.5rem)', color: '#fff', textAlign: 'center',
          marginTop: 48, lineHeight: 1.0, letterSpacing: '-0.01em',
          maxWidth: 1000, animationDelay: '0.3s'
        }}>
          ngondo.cm n'est pas un site web.
        </h2>
        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(2.8rem, 5.5vw, 5.5rem)', color: '#E87722', textAlign: 'center',
          marginTop: 4, lineHeight: 1.0, letterSpacing: '-0.01em',
          maxWidth: 1000, animationDelay: '0.7s'
        }}>
          C'est la mémoire d'un peuple,<br />enfin en sécurité.
        </h2>

        <div className="fade-up" style={{
          marginTop: 64, animationDelay: '1.4s',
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
            PRÉSENTATION III — DIASPORA.NGONDO.CM
          </span>
        </div>
      </div>
    </SlideLayout>
  )
}
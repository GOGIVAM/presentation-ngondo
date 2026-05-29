import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'
import WouriWaves from '../../components/svg/WouriWaves.jsx'

export default function S1_Ouverture() {
  return (
    <SlideLayout bg="dark" showLogo logoOpacity={0.4}>
      <WouriWaves opacity={0.6} />

      {/* Estampille éditoriale haut-droit */}
      <div className="fade-in" style={{
        position: 'absolute', top: '3vh', right: '6vw', zIndex: 10,
        textAlign: 'right', animationDelay: '2s'
      }}>
        <div style={{
          fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
          fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.3)', lineHeight: 1.8
        }}>
          Présentation I<br />NGONDO DIGITAL — 2026
        </div>
      </div>

      <div style={{
        position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: '0 8vw', zIndex: 5
      }}>
        <div className="fade-up" style={{
          marginBottom: 32, animationDelay: '0.1s',
          fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
          fontSize: '0.75rem', letterSpacing: '0.22em', textTransform: 'uppercase',
          color: 'var(--orange)'
        }}>
          NGONDO DIGITAL — PRÉSENTATION I
        </div>

        <h1 style={{ margin: 0 }}>
          <div className="fade-up oswald" style={{
            fontSize: 'clamp(4rem, 7vw, 7rem)', color: '#fff',
            lineHeight: 1.0, letterSpacing: '-0.01em', animationDelay: '0.3s'
          }}>Le Wouri coule</div>
          <div className="fade-up oswald" style={{
            fontSize: 'clamp(4rem, 7vw, 7rem)', color: '#fff',
            lineHeight: 1.0, letterSpacing: '-0.01em', animationDelay: '0.6s'
          }}>depuis des siècles.</div>

          <div className="fade-up oswald" style={{
            fontSize: 'clamp(4rem, 7vw, 7rem)', color: 'rgba(255,255,255,0.4)',
            lineHeight: 1.0, letterSpacing: '-0.01em',
            marginTop: '0.5em', animationDelay: '1.1s'
          }}>Mais les mémoires,</div>
          <div className="fade-up oswald" style={{
            fontSize: 'clamp(4rem, 7vw, 7rem)', color: 'rgba(255,255,255,0.4)',
            lineHeight: 1.0, letterSpacing: '-0.01em', animationDelay: '1.4s'
          }}>
            elles, peuvent{' '}
            <span style={{ color: '#E87722', opacity: 1 }}>s'effacer.</span>
          </div>
        </h1>
      </div>
    </SlideLayout>
  )
}
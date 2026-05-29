import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'
import WouriWaves from '../../components/svg/WouriWaves.jsx'
import logoNgondo from '../../assets/logo-ngondo.png'

const URLS = ['ngondo.cm', 'app.ngondo.cm', 'diaspora.ngondo.cm']

export default function S12_CloturGlobale() {
  return (
    <SlideLayout bg="dark">
      <WouriWaves opacity={0.25} />
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        padding: '0 6vw', zIndex: 5
      }}>
        <div className="fade-up"
          style={{
            background: '#FFFFFF',
            borderRadius: 8,
            padding: 16,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <img src={logoNgondo} alt="Logo Ngondo"
            style={{ width: 208, opacity: 0.95, display: 'block' }} />
        </div>

        {/* Phrase en douala */}
        <div className="fade-up" style={{ marginTop: 20, textAlign: 'center', animationDelay: '0.2s' }}>
          <div lang="dua" className="oswald" style={{
            color: '#E87722', fontSize: '1.0rem', letterSpacing: '0.14em', fontStyle: 'italic'
          }}>
            {/* TODO_LINGUISTIQUE: à valider avec la cellule Ngondo */}
            "Mbamba na Ngondo e di na bele"
          </div>
          <div style={{
            color: 'rgba(255,255,255,0.45)', fontSize: '0.85rem', marginTop: 6, fontStyle: 'italic',
            fontFamily: "'Barlow Condensed', sans-serif"
          }}>
            L'autorité du Ngondo vit dans le cœur du peuple
          </div>
        </div>

        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(2.4rem, 4.5vw, 4.5rem)', color: '#fff', textAlign: 'center',
          marginTop: 40, lineHeight: 1.1, letterSpacing: '-0.01em',
          maxWidth: 1000, animationDelay: '0.5s'
        }}>
          Trois plateformes. Un peuple.<br />
          <span style={{ color: '#E87722' }}>Une décision.</span>
        </h2>

        {/* Triptyque URLs — Space Mono */}
        <div className="fade-up" style={{
          marginTop: 52, display: 'flex', alignItems: 'center', gap: 28, animationDelay: '1.0s'
        }}>
          {URLS.map((url, i) => (
            <React.Fragment key={url}>
              <div className="mono" style={{
                color: '#fff', fontSize: '1.1rem', letterSpacing: '0.04em',
                opacity: 0.9
              }}>
                {url}
              </div>
              {i < URLS.length - 1 && (
                <svg width="3" height="36" viewBox="0 0 3 36" aria-hidden="true">
                  <line x1="1.5" y1="0" x2="1.5" y2="36" stroke="#E87722" strokeWidth="1.5"
                    strokeDasharray="36" strokeDashoffset="36">
                    <animate attributeName="stroke-dashoffset" from="36" to="0"
                      dur="0.8s" begin={`${1.4 + i * 0.25}s`} fill="freeze" />
                  </line>
                </svg>
              )}
            </React.Fragment>
          ))}
        </div>

        <p className="fade-up" style={{
          color: 'rgba(255,255,255,0.55)', marginTop: 52, fontSize: '1.1rem',
          textAlign: 'center', maxWidth: 680, animationDelay: '2.2s',
          lineHeight: 1.6, fontFamily: "'Barlow Condensed', sans-serif"
        }}>
          Prendre le contrôle du récit numérique Sawa —{' '}
          <span style={{ color: 'rgba(255,255,255,0.85)' }}>maintenant</span>.
        </p>

        <div className="fade-up oswald" style={{
          fontSize: 'clamp(1.4rem, 2.4vw, 2.4rem)', color: '#E87722',
          marginTop: 40, fontStyle: 'italic', letterSpacing: '0.02em',
          animationDelay: '3.2s'
        }}>
          La décision vous appartient.
        </div>
      </div>
    </SlideLayout>
  )
}

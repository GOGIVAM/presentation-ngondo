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

export default function S1_Ouverture() {
  return (
    <SlideLayout bg="dark">
      {/* Motif losanges Sawa en arrière-plan */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.05 }} aria-hidden="true">
        <defs>
          <pattern id="sawaDiamonds2" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M40,4 L76,40 L40,76 L4,40 Z" fill="none" stroke="#fff" strokeWidth="1" />
            <path d="M40,20 L60,40 L40,60 L20,40 Z" fill="none" stroke="#E87722" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#sawaDiamonds2)" />
      </svg>

      <div style={{
        position: 'absolute', inset: 0, padding: '5vh 6vw',
        display: 'grid', gridTemplateColumns: '45% 55%', gap: '5vw',
        alignItems: 'center'
      }}>
        {/* Colonne gauche — identité */}
        <div>
          <div className="fade-up"
            style={{
              background: '#FFFFFF',
              borderRadius: 8,
              padding: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <img src={logoNgondo} alt="Ngondo"
              style={{ width: 120, display: 'block' }} />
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

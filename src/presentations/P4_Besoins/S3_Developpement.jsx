import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

const MODULES = [
  {
    id: 'WEB',
    title: 'PLATEFORME WEB',
    items: [
      'Site institutionnel public (ngondo.cm)',
      'Encyclopédie interactive — villages, peuples, histoire',
      'Musée digital — galeries, objets, cérémonies',
      'Espace membres avec profils personnalisés',
    ],
    color: '#1655C0'
  },
  {
    id: 'MOB',
    title: 'APPLICATION MOBILE',
    items: [
      'iOS & Android (React Native)',
      'Arbre généalogique interactif',
      'Notifications événements & cérémonies',
      'Accès hors-ligne aux contenus essentiels',
    ],
    color: '#E87722'
  },
  {
    id: 'ADM',
    title: 'ADMINISTRATION',
    items: [
      'Back-office de gestion des villages',
      'Modération des contenus et contributions',
      'Gestion des membres et abonnements',
      'Tableaux de bord analytics',
    ],
    color: '#1655C0'
  },
  {
    id: 'LIV',
    title: 'LIVE & MÉDIAS',
    items: [
      'Diffusion en direct des cérémonies Ngondo',
      'Replay et archives vidéo indexées',
      'Podcast & émissions audio culturelles',
      'Galeries photographiques haute définition',
    ],
    color: '#E87722'
  },
]

const INFRA = [
  'Hébergement cloud sécurisé (Europe/Afrique)',
  'Base de données géographique et généalogique',
  'CDN pour les contenus média lourds',
  'Sécurité des données membres (RGPD)',
]

export default function S3_Developpement() {
  return (
    <SlideLayout bg="white">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>

        {/* En-tête */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
          marginBottom: 28 }}>
          <div>
            <div className="eyebrow fade-up">PHASE 02</div>
            <h2 className="oswald fade-up" style={{
              fontSize: 'clamp(2rem, 3.5vw, 3.5rem)', color: '#0d1b2e',
              marginTop: 10, lineHeight: 1.1, animationDelay: '0.2s'
            }}>
              Développement<br /><span style={{ color: '#1655C0' }}>de la plateforme</span>
            </h2>
          </div>
          <div className="fade-up" style={{
            animationDelay: '0.4s', textAlign: 'right',
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'rgba(13,27,46,0.28)', lineHeight: 1.9
          }}>
            Web · Mobile · Admin<br />Infra · Live
          </div>
        </div>

        {/* 4 modules */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 20 }}>
          {MODULES.map((mod, i) => (
            <div key={mod.id} className="fade-up" style={{
              animationDelay: `${0.4 + i * 0.12}s`,
              borderTop: `3px solid ${mod.color}`,
              padding: '14px 16px',
              background: 'rgba(13,27,46,0.03)'
            }}>
              <div className="oswald" style={{
                fontSize: '0.8rem', color: mod.color,
                letterSpacing: '0.1em', marginBottom: 10
              }}>{mod.title}</div>
              {mod.items.map((item, j) => (
                <div key={j} style={{
                  display: 'flex', gap: 8, alignItems: 'flex-start',
                  marginBottom: 7
                }}>
                  <div style={{
                    width: 4, height: 4, borderRadius: '50%',
                    background: mod.color, opacity: 0.5,
                    marginTop: 6, flexShrink: 0
                  }} />
                  <span style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: '0.82rem', color: 'rgba(13,27,46,0.65)',
                    lineHeight: 1.45
                  }}>{item}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Infrastructure */}
        <div className="fade-up" style={{
          animationDelay: '1.0s',
          padding: '14px 20px',
          background: '#071228',
          borderLeft: '3px solid rgba(22,85,192,0.5)',
          display: 'flex', alignItems: 'flex-start', gap: 24
        }}>
          <div className="oswald" style={{
            color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem',
            letterSpacing: '0.14em', whiteSpace: 'nowrap', paddingTop: 2
          }}>INFRASTRUCTURE</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 24px' }}>
            {INFRA.map((item, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 7
              }}>
                <div style={{ width: 3, height: 3, borderRadius: '50%', background: 'rgba(22,85,192,0.6)' }} />
                <span style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: '0.8rem', color: 'rgba(255,255,255,0.55)',
                  letterSpacing: '0.03em'
                }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideLayout>
  )
}

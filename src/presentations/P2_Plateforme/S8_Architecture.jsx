import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

const STACK = [
  { layer: 'BACKEND', tech: 'ASP.NET Core 8', why: 'Performance, sécurité, maturité — référence pour les API critiques.' },
  { layer: 'FRONTEND', tech: 'React.js 18 + Next.js', why: 'SSR pour le SEO institutionnel et la fluidité utilisateur.' },
  { layer: 'BASE DE DONNÉES', tech: 'PostgreSQL + PostGIS', why: 'Géolocalisation native des villages et données relationnelles robustes.' },
  { layer: 'INFRASTRUCTURE', tech: 'AWS (ECS, RDS, CloudFront)', why: 'Scalabilité mondiale et haute disponibilité.' }
]

export default function S8_Architecture() {
  return (
    <SlideLayout bg="dark">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>
        <div className="eyebrow fade-up">ARCHITECTURE TECHNIQUE</div>
        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(1.8rem, 3vw, 3rem)', color: '#fff', marginTop: 16,
          lineHeight: 1.15, maxWidth: '80%', animationDelay: '0.2s'
        }}>
          Une stack choisie<br />
          pour <span style={{ color: '#E87722' }}>durer</span>.
        </h2>

        <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {STACK.map((s, i) => (
            <div key={s.layer} className="slide-left" style={{
              display: 'grid', gridTemplateColumns: '180px 220px 1fr',
              gap: 24, padding: '18px 24px',
              background: 'rgba(255,255,255,0.04)',
              borderLeft: '3px solid #E87722',
              animationDuration: '0.8s',
              animationDelay: `${0.4 + i * 0.18}s`
            }}>
              <div className="oswald" style={{
                color: 'rgba(255,255,255,0.55)', fontSize: '0.85rem', letterSpacing: '0.12em',
                alignSelf: 'center'
              }}>
                {s.layer}
              </div>
              <div className="oswald" style={{ color: '#E87722', fontSize: '1.2rem', alignSelf: 'center' }}>
                {s.tech}
              </div>
              <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1rem', alignSelf: 'center' }}>
                {s.why}
              </div>
            </div>
          ))}
        </div>

        <div className="fade-up" style={{
          marginTop: 32, display: 'flex', alignItems: 'center', gap: 12,
          animationDelay: '1.4s'
        }}>
          <svg width="20" height="20" viewBox="0 0 20 20">
            <circle cx="10" cy="10" r="6" fill="#2E7D32">
              <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" />
            </circle>
          </svg>
          <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1rem' }}>
            Stack open-source ou industriellement éprouvée — aucune dépendance fragile.
          </span>
        </div>
      </div>
    </SlideLayout>
  )
}
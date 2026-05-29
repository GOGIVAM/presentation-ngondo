import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

const PROFESSIONS = [
  { label: 'INGÉNIEUR' },
  { label: 'MÉDECIN' },
  { label: 'AVOCAT' },
  { label: 'CHERCHEUR' },
  { label: 'ENTREPRENEUR' },
  { label: 'ARTISTE' }
]

function Silhouette({ accent }) {
  return (
    <svg width="64" height="92" viewBox="0 0 64 92" fill="none">
      <circle cx="32" cy="22" r="14" stroke={accent ? '#E87722' : '#1655C0'} strokeWidth="2" fill="none" />
      <path d="M8,84 Q8,52 32,52 Q56,52 56,84" stroke={accent ? '#E87722' : '#1655C0'} strokeWidth="2" fill="none" />
      {accent && (
        <circle cx="50" cy="14" r="4" fill="#E87722">
          <animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite" />
        </circle>
      )}
    </svg>
  )
}

export default function S2_QuiEstLaDiaspora() {
  return (
    <SlideLayout bg="light">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>
        <div className="eyebrow fade-up">QUI EST LA DIASPORA SAWA ?</div>
        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(1.8rem, 3vw, 3rem)', color: '#0d1b2e', marginTop: 16,
          lineHeight: 1.15, maxWidth: '85%', animationDelay: '0.2s'
        }}>
          Une ressource intellectuelle<br />
          et financière <span style={{ color: '#E87722' }}>considérable</span>.<br />
          <span style={{ fontSize: '0.6em', color: 'rgba(13,27,46,0.6)' }}>
            Sans canal structuré aujourd'hui.
          </span>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)',
          gap: 24, marginTop: 40 }}>
          {PROFESSIONS.map((p, i) => (
            <div key={p.label} className="fade-up" style={{
              textAlign: 'center', animationDelay: `${0.4 + i * 0.1}s`
            }}>
              <Silhouette accent={i % 3 === 1} />
              <div className="oswald" style={{
                fontSize: '0.85rem', color: '#0d1b2e', marginTop: 10, letterSpacing: '0.1em'
              }}>
                {p.label}
              </div>
            </div>
          ))}
        </div>

        {/* Séparateur SVG */}
        <svg style={{ display: 'block', margin: '40px 0', width: '100%', height: 2 }}
          preserveAspectRatio="none" viewBox="0 0 100 2" aria-hidden="true">
          <line x1="0" y1="1" x2="100" y2="1" stroke="#E87722" strokeWidth="2"
            strokeDasharray="100" strokeDashoffset="100">
            <animate attributeName="stroke-dashoffset" from="100" to="0"
              dur="1.4s" begin="1.2s" fill="freeze" />
          </line>
        </svg>

        <div className="fade-up" style={{ animationDelay: '1.6s', display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
          <div>
            <div className="oswald" style={{ fontSize: '3rem', color: '#1655C0' }}>10+</div>
            <div style={{ color: 'rgba(13,27,46,0.65)', textTransform: 'uppercase',
              letterSpacing: '0.1em', fontSize: '0.85rem' }}>PAYS CIBLÉS</div>
          </div>
          <div>
            <div className="oswald" style={{ fontSize: '3rem', color: '#E87722' }}>500+</div>
            <div style={{ color: 'rgba(13,27,46,0.65)', textTransform: 'uppercase',
              letterSpacing: '0.1em', fontSize: '0.85rem' }}>MEMBRES AN 1</div>
          </div>
          <div>
            <div className="oswald" style={{ fontSize: '3rem', color: '#1655C0' }}>
              15M<span style={{ fontSize: '0.5em' }}> FCFA</span>
            </div>
            <div style={{ color: 'rgba(13,27,46,0.65)', textTransform: 'uppercase',
              letterSpacing: '0.1em', fontSize: '0.85rem' }}>OBJECTIF AN 2</div>
          </div>
        </div>
      </div>
    </SlideLayout>
  )
}
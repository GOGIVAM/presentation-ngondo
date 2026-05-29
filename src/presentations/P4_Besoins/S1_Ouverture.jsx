import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

const PHASES = [
  { num: '01', label: 'COLLECTE', sub: 'Terrain · Archives · Témoignages · Généalogies', color: '#E87722' },
  { num: '02', label: 'DÉVELOPPEMENT', sub: 'Web · Mobile · Admin · Live · Infra', color: '#1655C0' },
  { num: '03', label: 'IA & CLAUDE', sub: 'Intégration API · Prompts · Traitement données', color: '#E87722' },
  { num: '04', label: 'LANCEMENT', sub: 'Tests · Formation · Déploiement · Maintenance', color: '#1655C0' },
]

export default function S1_Ouverture() {
  return (
    <SlideLayout bg="dark">
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '6vh 8vw',
        textAlign: 'center'
      }}>

        <div className="eyebrow fade-up" style={{ color: '#E87722' }}>
          P4 — RECENSER POUR CONCRÉTISER
        </div>

        <h1 className="oswald fade-up" style={{
          fontSize: 'clamp(2.8rem, 5.5vw, 6.5rem)', color: '#fff',
          lineHeight: 1.0, marginTop: 24, animationDelay: '0.2s',
          letterSpacing: '-0.02em'
        }}>
          Tout ce qu'il faut.<br />
          <span style={{ color: '#E87722' }}>De bout en bout.</span>
        </h1>

        <p className="fade-up" style={{
          color: 'rgba(255,255,255,0.55)', marginTop: 28,
          fontSize: 'clamp(0.95rem, 1.3vw, 1.2rem)',
          fontFamily: "'Barlow Condensed', sans-serif",
          lineHeight: 1.65, maxWidth: 580, animationDelay: '0.5s'
        }}>
          Ce chapitre recense l'ensemble des besoins nécessaires pour développer
          la plateforme Ngondo — de la première collecte terrain jusqu'à l'utilisation
          de Claude en production. Aucun engagement financier ici : uniquement les besoins.
        </p>

        {/* Timeline 4 phases */}
        <div className="fade-up" style={{
          marginTop: 56, width: '100%', maxWidth: 900,
          display: 'flex', alignItems: 'flex-start',
          animationDelay: '0.9s'
        }}>
          {PHASES.map((phase, i) => (
            <React.Fragment key={phase.num}>
              <div style={{ flex: 1, textAlign: 'center' }}>
                <div className="oswald" style={{
                  fontSize: '2.8rem', color: phase.color, opacity: 0.2,
                  lineHeight: 1, letterSpacing: '-0.02em'
                }}>{phase.num}</div>
                <div className="oswald" style={{
                  fontSize: '1rem', color: phase.color,
                  letterSpacing: '0.08em', marginTop: 4
                }}>{phase.label}</div>
                <div style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: '0.76rem', color: 'rgba(255,255,255,0.35)',
                  marginTop: 6, letterSpacing: '0.04em',
                  lineHeight: 1.4
                }}>{phase.sub}</div>
              </div>
              {i < PHASES.length - 1 && (
                <div style={{
                  width: 32, display: 'flex', alignItems: 'center',
                  paddingTop: 38, flexShrink: 0
                }}>
                  <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.12)' }} />
                  <svg width="8" height="8" viewBox="0 0 8 8" style={{ marginLeft: 2 }}>
                    <path d="M0 4L8 4M5 1L8 4L5 7" stroke="rgba(255,255,255,0.25)"
                      strokeWidth="1.2" fill="none" strokeLinecap="round" />
                  </svg>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="fade-up" style={{
          marginTop: 48, animationDelay: '1.4s',
          display: 'inline-flex', alignItems: 'center', gap: 10,
          padding: '8px 20px',
          border: '1px solid rgba(232,119,34,0.22)',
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

import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

const PHASES = [
  {
    num: '01',
    label: 'COLLECTE TERRAIN',
    color: '#E87722',
    mois: 'M1 → M6',
    blocs: [
      'Mission terrain — 30 villages',
      'Captation audio-vidéo cérémonies',
      'Généalogies 5 générations',
      'Inventaire photographique patrimoine',
      'Transcription traditions orales',
      'Fiches 50 personnalités Sawa',
    ]
  },
  {
    num: '02',
    label: 'DÉVELOPPEMENT PLATEFORME',
    color: '#1655C0',
    mois: 'M3 → M10',
    blocs: [
      'Cahier des charges & maquettes UI/UX',
      'Développement web Next.js (ngondo.cm)',
      'Application mobile React Native iOS/Android',
      'Back-office administration & modération',
      'Infrastructure AWS (ECS, RDS, S3, IVS)',
      'Système de membership à paliers',
    ]
  },
  {
    num: '03',
    label: 'INTÉGRATION CLAUDE (IA)',
    color: '#E87722',
    mois: 'M5 → M11',
    blocs: [
      'Intégration API Anthropic côté serveur',
      'System prompts culturels Sawa (corpus)',
      'Pipeline RAG — base vectorielle',
      'Assistant diaspora chatbot en production',
      'Modération automatique des contenus',
      'Commentaires live culturels temps réel',
    ]
  },
  {
    num: '04',
    label: 'TESTS & LANCEMENT',
    color: '#1655C0',
    mois: 'M10 → M12',
    blocs: [
      'Tests utilisateurs — membres diaspora',
      'Recette culturelle — autorités Ngondo',
      'Formation équipe administration',
      'Déploiement progressif (beta → public)',
      'Objectif : 500 membres payants an 1',
      'Premier live Ngondo annuel en production',
    ]
  },
]

export default function S6_Timeline() {
  return (
    <SlideLayout bg="white">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>

        <div className="eyebrow fade-up">SYNTHÈSE DES BESOINS — TIMELINE</div>
        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(1.8rem, 3vw, 3.2rem)', color: '#0d1b2e',
          marginTop: 12, lineHeight: 1.1, animationDelay: '0.2s', marginBottom: 30
        }}>
          12 mois. <span style={{ color: '#1655C0' }}>4 phases.</span><br />
          <span style={{ color: '#E87722', fontSize: '0.65em' }}>Un seul objectif : lancer le Ngondo digital.</span>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0 20px' }}>
          {PHASES.map((phase, i) => (
            <div key={phase.num} className="fade-up" style={{ animationDelay: `${0.3 + i * 0.15}s` }}>

              {/* Header phase */}
              <div style={{
                borderTop: `3px solid ${phase.color}`,
                padding: '14px 0 10px'
              }}>
                <div className="oswald" style={{
                  fontSize: '2.4rem', color: phase.color, opacity: 0.15,
                  lineHeight: 1, letterSpacing: '-0.02em'
                }}>{phase.num}</div>
                <div className="oswald" style={{
                  fontSize: '0.82rem', color: phase.color,
                  letterSpacing: '0.08em', marginTop: 4
                }}>{phase.label}</div>
                <div style={{
                  display: 'inline-block', marginTop: 8,
                  background: `${phase.color}18`,
                  border: `1px solid ${phase.color}44`,
                  padding: '3px 10px',
                  fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
                  fontSize: '0.65rem', letterSpacing: '0.16em',
                  color: phase.color
                }}>{phase.mois}</div>
              </div>

              {/* Blocs */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {phase.blocs.map((bloc, j) => (
                  <div key={j} style={{
                    display: 'flex', gap: 9, alignItems: 'flex-start',
                    padding: '7px 0',
                    borderBottom: '1px solid rgba(13,27,46,0.06)'
                  }}>
                    <div style={{
                      width: 4, height: 4, borderRadius: '50%',
                      background: phase.color, opacity: 0.45,
                      marginTop: 5, flexShrink: 0
                    }} />
                    <span style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: '0.82rem', color: 'rgba(13,27,46,0.68)',
                      lineHeight: 1.4
                    }}>{bloc}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Barre de progression globale */}
        <div className="fade-up" style={{
          marginTop: 24, animationDelay: '1.2s'
        }}>
          <div style={{ display: 'flex', height: 6, gap: 2, borderRadius: 3, overflow: 'hidden' }}>
            <div style={{ flex: 6, background: '#E87722', opacity: 0.75, borderRadius: '3px 0 0 3px' }} />
            <div style={{ flex: 8, background: '#1655C0', opacity: 0.75 }} />
            <div style={{ flex: 7, background: '#E87722', opacity: 0.5 }} />
            <div style={{ flex: 3, background: '#1655C0', opacity: 0.75, borderRadius: '0 3px 3px 0' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
            <span style={{
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
              fontSize: '0.62rem', letterSpacing: '0.16em', textTransform: 'uppercase',
              color: 'rgba(13,27,46,0.3)'
            }}>M1</span>
            <span style={{
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
              fontSize: '0.62rem', letterSpacing: '0.16em', textTransform: 'uppercase',
              color: 'rgba(13,27,46,0.3)'
            }}>LANCEMENT PUBLIC — M12</span>
          </div>
        </div>
      </div>
    </SlideLayout>
  )
}

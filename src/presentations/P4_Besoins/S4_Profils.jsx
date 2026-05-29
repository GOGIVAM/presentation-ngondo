import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

const COLLECTE = [
  {
    role: 'COORDINATEUR DE COLLECTE',
    resp: 'Supervision terrain, coordination avec les chefs de village, validation des données.',
    phase: 'Phase 1'
  },
  {
    role: 'ARCHIVISTE / DOCUMENTALISTE',
    resp: 'Traitement, classification et indexation des archives audio, vidéo et photographiques.',
    phase: 'Phase 1'
  },
  {
    role: 'AMBASSADEURS LOCAUX',
    resp: 'Relais dans chaque village pour les collectes de terrain, les entretiens et la vérification.',
    phase: 'Phase 1'
  },
]

const DEV = [
  {
    role: 'DÉVELOPPEUR FULL-STACK',
    resp: 'Conception et développement de la plateforme web — front, back, API et base de données.',
    phase: 'Phase 2'
  },
  {
    role: 'DÉVELOPPEUR MOBILE',
    resp: 'Application iOS & Android (React Native). Synchronisation offline, notifications push.',
    phase: 'Phase 2'
  },
  {
    role: 'DESIGNER UI/UX',
    resp: 'Direction artistique, maquettes, système de design. Identité visuelle Ngondo Digital.',
    phase: 'Phase 2'
  },
  {
    role: 'CHEF DE PROJET TECH',
    resp: 'Pilotage du développement, relation prestataires, cahier des charges et recette.',
    phase: 'Phase 2'
  },
]

function ProfileCard({ role, resp, phase, color, delay }) {
  return (
    <div className="fade-up" style={{
      padding: '12px 16px',
      borderLeft: `3px solid ${color}`,
      background: 'rgba(255,255,255,0.025)',
      animationDelay: delay
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 5 }}>
        <div className="oswald" style={{
          fontSize: '0.82rem', color: '#fff',
          letterSpacing: '0.07em', lineHeight: 1.3
        }}>{role}</div>
        <div style={{
          fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
          fontSize: '0.6rem', letterSpacing: '0.16em', textTransform: 'uppercase',
          color, opacity: 0.6, whiteSpace: 'nowrap', paddingTop: 2
        }}>{phase}</div>
      </div>
      <p style={{
        fontFamily: "'Barlow Condensed', sans-serif",
        fontSize: '0.8rem', color: 'rgba(255,255,255,0.45)',
        lineHeight: 1.5, margin: 0
      }}>{resp}</p>
    </div>
  )
}

export default function S4_Profils() {
  return (
    <SlideLayout bg="dark">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>

        <div className="eyebrow fade-up" style={{ color: '#E87722' }}>PROFILS NÉCESSAIRES</div>
        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(1.8rem, 3vw, 3rem)', color: '#fff',
          marginTop: 12, lineHeight: 1.1, animationDelay: '0.2s', marginBottom: 28
        }}>
          Les personnes<br />qu'il faut réunir.
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 40px' }}>

          {/* Collecte */}
          <div>
            <div className="fade-up" style={{
              animationDelay: '0.3s',
              display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14
            }}>
              <div style={{ width: 24, height: 1, background: '#E87722', opacity: 0.6 }} />
              <div className="oswald" style={{
                color: '#E87722', fontSize: '0.9rem', letterSpacing: '0.12em'
              }}>PHASE COLLECTE</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {COLLECTE.map((p, i) => (
                <ProfileCard key={p.role} {...p} color="#E87722"
                  delay={`${0.4 + i * 0.12}s`} />
              ))}
            </div>
          </div>

          {/* Développement */}
          <div>
            <div className="fade-up" style={{
              animationDelay: '0.3s',
              display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14
            }}>
              <div style={{ width: 24, height: 1, background: '#1655C0', opacity: 0.6 }} />
              <div className="oswald" style={{
                color: '#1655C0', fontSize: '0.9rem', letterSpacing: '0.12em'
              }}>PHASE DÉVELOPPEMENT</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {DEV.map((p, i) => (
                <ProfileCard key={p.role} {...p} color="#1655C0"
                  delay={`${0.4 + i * 0.12}s`} />
              ))}
            </div>
          </div>
        </div>

        {/* Note finale */}
        <div className="fade-up" style={{
          marginTop: 20, padding: '10px 20px',
          border: '1px solid rgba(255,255,255,0.06)',
          animationDelay: '1.4s', display: 'flex', alignItems: 'center', gap: 14
        }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#E87722', opacity: 0.5 }} />
          <span style={{
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: '0.7rem', letterSpacing: '0.16em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.28)'
          }}>
            Ces profils peuvent être salariés, prestataires, bénévoles engagés ou partenaires institutionnels.
            Aucun tarif n'est défini ici.
          </span>
        </div>
      </div>
    </SlideLayout>
  )
}

import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

const COLLECTE = [
  {
    role: 'COORDINATEUR DE COLLECTE',
    resp: 'Supervision terrain, coordination avec les chefs de village, validation des données collectées auprès des autorités traditionnelles.',
    phase: 'Phase 1'
  },
  {
    role: 'ARCHIVISTE / DOCUMENTALISTE',
    resp: "Traitement, classification et indexation des archives audio, vidéo et photographiques. Structuration des données pour l'encyclopédie.",
    phase: 'Phase 1'
  },
  {
    role: 'AMBASSADEURS LOCAUX (×30)',
    resp: 'Un relais par village pour les collectes terrain, les entretiens avec les anciens et la vérification culturelle des contenus.',
    phase: 'Phase 1'
  },
  {
    role: 'LOCUTEUR NATIF DOUALA',
    resp: 'Transcription et vérification des enregistrements oraux. Révision des traductions générées par Claude avant publication.',
    phase: 'Phase 1 & 2'
  },
]

const DEV = [
  {
    role: 'DÉVELOPPEUR FULL-STACK',
    resp: 'Conception et développement de la plateforme web Next.js — front, back, API REST et base de données PostgreSQL + PostGIS.',
    phase: 'Phase 2'
  },
  {
    role: 'DÉVELOPPEUR MOBILE',
    resp: 'Application iOS & Android (React Native). Arbre généalogique, synchronisation offline, notifications push, carte diaspora.',
    phase: 'Phase 2'
  },
  {
    role: 'DESIGNER UI/UX',
    resp: 'Direction artistique, maquettes Figma, système de design Ngondo. Identité visuelle cohérente sur web, mobile et admin.',
    phase: 'Phase 2'
  },
  {
    role: 'CHEF DE PROJET TECH',
    resp: 'Pilotage du développement, relation prestataires, rédaction du cahier des charges, recette et validation avant lancement.',
    phase: 'Phase 2'
  },
  {
    role: 'INGÉNIEUR IA / INTÉGRATION CLAUDE',
    resp: "Intégration de l'API Anthropic, conception des system prompts culturels, pipeline RAG, monitoring des appels et supervision IA.",
    phase: 'Phase 2 & 3'
  },
  {
    role: 'INGÉNIEUR DEVOPS / AWS',
    resp: "Configuration et maintenance de l'infrastructure AWS (ECS, RDS, S3, IVS, CloudFront, Cognito). Sécurité, backups, scalabilité.",
    phase: 'Phase 2'
  },
]

function ProfileCard({ role, resp, phase, color, delay }) {
  return (
    <div className="fade-up" style={{
      padding: '10px 14px',
      borderLeft: `3px solid ${color}`,
      background: 'rgba(255,255,255,0.025)',
      animationDelay: delay
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 4 }}>
        <div className="oswald" style={{
          fontSize: '0.78rem', color: '#fff',
          letterSpacing: '0.07em', lineHeight: 1.3
        }}>{role}</div>
        <div style={{
          fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
          fontSize: '0.58rem', letterSpacing: '0.16em', textTransform: 'uppercase',
          color, opacity: 0.6, whiteSpace: 'nowrap', paddingTop: 2
        }}>{phase}</div>
      </div>
      <p style={{
        fontFamily: "'Barlow Condensed', sans-serif",
        fontSize: '0.76rem', color: 'rgba(255,255,255,0.42)',
        lineHeight: 1.45, margin: 0
      }}>{resp}</p>
    </div>
  )
}

export default function S5_Profils() {
  return (
    <SlideLayout bg="dark">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>

        <div className="eyebrow fade-up" style={{ color: '#E87722' }}>PROFILS NÉCESSAIRES</div>
        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(1.8rem, 3vw, 3rem)', color: '#fff',
          marginTop: 12, lineHeight: 1.1, animationDelay: '0.2s', marginBottom: 24
        }}>
          Les personnes<br />qu'il faut réunir.
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 40px' }}>

          <div>
            <div className="fade-up" style={{
              animationDelay: '0.3s',
              display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12
            }}>
              <div style={{ width: 24, height: 1, background: '#E87722', opacity: 0.6 }} />
              <div className="oswald" style={{
                color: '#E87722', fontSize: '0.85rem', letterSpacing: '0.12em'
              }}>PHASE COLLECTE (4 profils)</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {COLLECTE.map((p, i) => (
                <ProfileCard key={p.role} {...p} color="#E87722"
                  delay={`${0.4 + i * 0.1}s`} />
              ))}
            </div>
          </div>

          <div>
            <div className="fade-up" style={{
              animationDelay: '0.3s',
              display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12
            }}>
              <div style={{ width: 24, height: 1, background: '#1655C0', opacity: 0.6 }} />
              <div className="oswald" style={{
                color: '#1655C0', fontSize: '0.85rem', letterSpacing: '0.12em'
              }}>PHASE DÉVELOPPEMENT (6 profils)</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {DEV.map((p, i) => (
                <ProfileCard key={p.role} {...p} color="#1655C0"
                  delay={`${0.4 + i * 0.1}s`} />
              ))}
            </div>
          </div>
        </div>

        <div className="fade-up" style={{
          marginTop: 18, padding: '10px 18px',
          border: '1px solid rgba(255,255,255,0.06)',
          animationDelay: '1.6s', display: 'flex', alignItems: 'center', gap: 14
        }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#E87722', opacity: 0.5 }} />
          <span style={{
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: '0.68rem', letterSpacing: '0.16em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.28)'
          }}>
            Ces profils peuvent être salariés, prestataires, bénévoles engagés ou partenaires institutionnels. Aucun tarif défini ici.
          </span>
        </div>
      </div>
    </SlideLayout>
  )
}

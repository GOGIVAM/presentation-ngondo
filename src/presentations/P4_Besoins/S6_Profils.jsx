import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

const TERRAIN = [
  { role: 'COORDINATEUR DE COLLECTE', resp: 'Supervision terrain, coordination avec les chefs de village, validation des données. Pilote les 30 ambassadeurs.', phase: 'Phase 1' },
  { role: "ARCHIVISTE / DOCUMENTALISTE", resp: "Traitement, classification et indexation des archives audio, vidéo et photographiques. Structuration pour l'encyclopédie.", phase: 'Phase 1' },
  { role: 'LOCUTEUR NATIF DOUALA', resp: 'Transcription et vérification des enregistrements oraux. Révision de toutes les traductions générées par Claude.', phase: 'Phase 1 & 2' },
  { role: 'AMBASSADEURS LOCAUX (×30)', resp: 'Un relais par village pour les collectes terrain, les entretiens avec les anciens et la vérification culturelle.', phase: 'Phase 1' },
]

const TECH = [
  { role: 'DÉVELOPPEUR FULL-STACK', resp: 'Next.js, Node.js, PostgreSQL + PostGIS. Site web, API REST, back-office. Profil senior recommandé.', phase: 'Phase 2' },
  { role: 'DÉVELOPPEUR MOBILE', resp: 'React Native iOS & Android. Arbre généalogique, offline, carte diaspora, notifications push.', phase: 'Phase 2' },
  { role: 'INGÉNIEUR IA / CLAUDE', resp: 'Intégration API Anthropic, system prompts, pipeline RAG (pgvector), monitoring appels, supervision qualité.', phase: 'Phase 2 & 3' },
  { role: 'INGÉNIEUR DEVOPS / AWS', resp: 'Configuration et maintenance ECS, RDS, S3, IVS, CloudFront, Cognito. CI/CD GitHub Actions. Sécurité.', phase: 'Phase 2' },
  { role: 'DESIGNER UI/UX', resp: 'Direction artistique Figma, système de design Ngondo, maquettes web et mobile. Cohérence visuelle totale.', phase: 'Phase 2' },
  { role: 'CHEF DE PROJET TECH', resp: 'Pilotage du développement, relation prestataires, cahier des charges, recette et validation avant lancement.', phase: 'Phase 2' },
]

function Card({ role, resp, phase, color, delay }) {
  return (
    <div className="fade-up" style={{
      padding: '10px 13px', borderLeft: `3px solid ${color}`,
      background: 'rgba(255,255,255,0.025)', animationDelay: delay
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 4 }}>
        <div className="oswald" style={{ fontSize: '0.76rem', color: '#fff', letterSpacing: '0.07em', lineHeight: 1.3 }}>
          {role}
        </div>
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
          fontSize: '0.58rem', letterSpacing: '0.16em', textTransform: 'uppercase',
          color, opacity: 0.6, whiteSpace: 'nowrap', paddingTop: 2 }}>{phase}</div>
      </div>
      <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '0.75rem',
        color: 'rgba(255,255,255,0.42)', lineHeight: 1.45, margin: 0 }}>{resp}</p>
    </div>
  )
}

export default function S6_Profils() {
  return (
    <SlideLayout bg="dark">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>
        <div className="eyebrow fade-up" style={{ color: '#E87722' }}>BESOINS — RESSOURCES HUMAINES</div>
        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(1.8rem, 3vw, 3rem)', color: '#fff',
          marginTop: 12, lineHeight: 1.1, animationDelay: '0.2s', marginBottom: 24
        }}>
          Les 10 profils<br />qu'il faut réunir.
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 40px' }}>
          <div>
            <div className="fade-up" style={{
              animationDelay: '0.3s', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12
            }}>
              <div style={{ width: 24, height: 1, background: '#E87722', opacity: 0.6 }} />
              <div className="oswald" style={{ color: '#E87722', fontSize: '0.85rem', letterSpacing: '0.12em' }}>
                ÉQUIPE TERRAIN (4 profils)
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {TERRAIN.map((p, i) => (
                <Card key={p.role} {...p} color="#E87722" delay={`${0.4 + i * 0.1}s`} />
              ))}
            </div>
          </div>

          <div>
            <div className="fade-up" style={{
              animationDelay: '0.3s', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12
            }}>
              <div style={{ width: 24, height: 1, background: '#1655C0', opacity: 0.6 }} />
              <div className="oswald" style={{ color: '#1655C0', fontSize: '0.85rem', letterSpacing: '0.12em' }}>
                ÉQUIPE TECH (6 profils)
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {TECH.map((p, i) => (
                <Card key={p.role} {...p} color="#1655C0" delay={`${0.4 + i * 0.1}s`} />
              ))}
            </div>
          </div>
        </div>

        <div className="fade-up" style={{
          marginTop: 18, padding: '10px 18px', border: '1px solid rgba(255,255,255,0.06)',
          animationDelay: '1.6s', display: 'flex', alignItems: 'center', gap: 14
        }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#E87722', opacity: 0.5 }} />
          <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: '0.68rem', letterSpacing: '0.16em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.28)' }}>
            Profils : salariés · prestataires · bénévoles engagés · partenaires institutionnels — aucun tarif défini ici
          </span>
        </div>
      </div>
    </SlideLayout>
  )
}

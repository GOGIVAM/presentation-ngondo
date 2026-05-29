import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

const BLOCS = [
  {
    phase: '01', label: 'TERRAIN', color: '#E87722', mois: 'M1 → M6',
    outils: [
      'Caméras 4K + micro terrain',
      'Enregistreur audio Zoom H5/H6',
      'Tablettes ×30 + KoboToolbox',
      'GPS + disques SSD backup ×3',
      'Logistique : véhicules + hébergement',
    ]
  },
  {
    phase: '02', label: 'DÉVELOPPEMENT', color: '#1655C0', mois: 'M3 → M10',
    outils: [
      'React.js / Next.js / React Native',
      'Node.js + PostgreSQL + PostGIS',
      'GitHub + GitHub Actions CI/CD',
      'Docker + VS Code + Figma',
      'Stripe / CinetPay · Mapbox · Sentry',
    ]
  },
  {
    phase: '03', label: 'CLOUD AWS', color: '#E87722', mois: 'M3 → ∞',
    outils: [
      'ECS Fargate · RDS Multi-AZ',
      'S3 · CloudFront CDN mondial',
      'IVS (live) · MediaConvert',
      'Cognito · SES · SNS · CloudWatch',
      'WAF + SSL + backups automatiques',
    ]
  },
  {
    phase: '04', label: 'CLAUDE (IA)', color: '#1655C0', mois: 'M5 → ∞',
    outils: [
      'Compte API Anthropic + clé sécurisée',
      'SDK Node.js @anthropic-ai/sdk',
      'Base vectorielle pgvector / Pinecone',
      'System prompts culturels Sawa',
      'Supervision humaine obligatoire',
    ]
  },
]

const DOMAINES = [
  { label: 'Nom de domaine', val: 'ngondo.cm + diaspora.ngondo.cm' },
  { label: 'Hébergement email', val: 'AWS SES ou Google Workspace' },
  { label: 'Paiement mobile', val: 'CinetPay (Orange Money / MTN)' },
  { label: 'Analytics', val: 'Google Analytics 4 ou Plausible' },
  { label: 'Gestion de projet', val: 'Notion / Linear / Jira' },
  { label: 'Communication équipe', val: 'Slack ou Discord' },
]

export default function S7_Synthese() {
  return (
    <SlideLayout bg="white">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>
        <div className="eyebrow fade-up">SYNTHÈSE GLOBALE — TOUS LES BESOINS</div>
        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(1.8rem, 3vw, 3.2rem)', color: '#0d1b2e',
          marginTop: 12, lineHeight: 1.1, animationDelay: '0.2s', marginBottom: 24
        }}>
          4 phases. <span style={{ color: '#1655C0' }}>Tout le matériel.</span><br />
          <span style={{ color: '#E87722', fontSize: '0.65em' }}>De la caméra terrain jusqu'à Claude en production.</span>
        </h2>

        {/* 4 colonnes phases */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0 16px', marginBottom: 20 }}>
          {BLOCS.map((b, i) => (
            <div key={b.phase} className="fade-up" style={{ animationDelay: `${0.3 + i * 0.12}s` }}>
              <div style={{ borderTop: `3px solid ${b.color}`, paddingTop: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                  <div className="oswald" style={{ fontSize: '0.8rem', color: b.color, letterSpacing: '0.08em' }}>
                    {b.label}
                  </div>
                  <div style={{
                    fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
                    fontSize: '0.6rem', letterSpacing: '0.12em',
                    color: b.color, opacity: 0.5, paddingTop: 2
                  }}>{b.mois}</div>
                </div>
                {b.outils.map((outil, j) => (
                  <div key={j} style={{ display: 'flex', gap: 7, alignItems: 'flex-start',
                    padding: '6px 0', borderBottom: '1px solid rgba(13,27,46,0.06)' }}>
                    <div style={{ width: 4, height: 4, borderRadius: '50%',
                      background: b.color, opacity: 0.4, marginTop: 5, flexShrink: 0 }} />
                    <span style={{ fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: '0.8rem', color: 'rgba(13,27,46,0.65)', lineHeight: 1.4 }}>{outil}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Autres outils transversaux */}
        <div className="fade-up" style={{
          animationDelay: '0.9s',
          padding: '13px 18px', background: '#071228',
          borderLeft: '3px solid rgba(232,119,34,0.4)',
          display: 'flex', alignItems: 'flex-start', gap: 20
        }}>
          <div className="oswald" style={{
            color: 'rgba(255,255,255,0.4)', fontSize: '0.72rem',
            letterSpacing: '0.14em', whiteSpace: 'nowrap', paddingTop: 2
          }}>OUTILS TRANSVERSAUX</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px 28px' }}>
            {DOMAINES.map((d, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 3, height: 3, borderRadius: '50%', background: 'rgba(232,119,34,0.6)' }} />
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: '0.78rem', color: 'rgba(255,255,255,0.55)', letterSpacing: '0.03em' }}>
                  <span style={{ color: '#E87722', fontWeight: 700 }}>{d.label}</span> — {d.val}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideLayout>
  )
}

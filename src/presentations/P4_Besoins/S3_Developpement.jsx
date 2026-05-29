import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

const COLS = [
  {
    label: 'LANGAGES & FRAMEWORKS',
    color: '#1655C0',
    items: [
      'React.js + Next.js (site web / SSR)',
      'React Native (iOS & Android)',
      'Node.js + Express (API REST backend)',
      'PostgreSQL + PostGIS (base de données)',
      'Python (scripts IA / traitement données)',
      'TypeScript (typage fort front & back)',
      'Tailwind CSS (styling)',
      'Prisma ORM (modélisation BDD)',
    ]
  },
  {
    label: 'OUTILS DE DÉVELOPPEMENT',
    color: '#1655C0',
    items: [
      'VS Code (éditeur principal)',
      'Git + GitHub (versioning & collaboration)',
      'GitHub Actions (CI/CD pipeline)',
      'Docker (containerisation locale)',
      'Postman (tests API)',
      'Jest + React Testing Library (tests)',
      'ESLint + Prettier (qualité code)',
      'Figma (maquettes & design system)',
    ]
  },
  {
    label: 'SERVICES & LICENCES',
    color: '#E87722',
    items: [
      'AWS (hébergement cloud complet — voir slide suivante)',
      'Stripe ou CinetPay (paiements membres & boutique)',
      'SendGrid / AWS SES (emails transactionnels)',
      'Firebase Cloud Messaging (notifications push mobile)',
      'Sentry (monitoring erreurs production)',
      'Datadog ou CloudWatch (logs & métriques)',
      'Cloudinary (optimisation & CDN images)',
      'Mapbox (carte diaspora mondiale interactive)',
    ]
  },
  {
    label: 'SÉCURITÉ & CONFORMITÉ',
    color: '#E87722',
    items: [
      'AWS Cognito (authentification & gestion membres)',
      'SSL/TLS — certificat HTTPS ngondo.cm',
      'Chiffrement SHA-256 des communiqués officiels',
      'QR Code de vérification publique (qrcode.react)',
      'Politique RGPD — gestion consentements',
      'Backups automatiques RDS Multi-AZ',
      'WAF (Web Application Firewall) anti-attaques',
      'Audit de sécurité avant lancement public',
    ]
  },
]

export default function S3_Developpement() {
  return (
    <SlideLayout bg="white">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 22 }}>
          <div>
            <div className="eyebrow fade-up">BESOINS — PHASE 02</div>
            <h2 className="oswald fade-up" style={{
              fontSize: 'clamp(2rem, 3.5vw, 3.5rem)', color: '#0d1b2e',
              marginTop: 10, lineHeight: 1.1, animationDelay: '0.2s'
            }}>
              Outils de<br /><span style={{ color: '#1655C0' }}>Développement</span>
            </h2>
          </div>
          <div className="fade-up" style={{
            animationDelay: '0.4s', textAlign: 'right',
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'rgba(13,27,46,0.28)', lineHeight: 1.9
          }}>Langages · Frameworks<br />Licences · Sécurité</div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0 16px' }}>
          {COLS.map((col, i) => (
            <div key={col.label} className="fade-up" style={{
              animationDelay: `${0.3 + i * 0.12}s`,
              borderTop: `3px solid ${col.color}`,
              paddingTop: 14
            }}>
              <div className="oswald" style={{
                fontSize: '0.78rem', color: col.color,
                letterSpacing: '0.1em', marginBottom: 14
              }}>{col.label}</div>
              {col.items.map((item, j) => (
                <div key={j} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', marginBottom: 8 }}>
                  <div style={{ width: 4, height: 4, borderRadius: '50%',
                    background: col.color, opacity: 0.45, marginTop: 5, flexShrink: 0 }} />
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: '0.8rem', color: 'rgba(13,27,46,0.65)', lineHeight: 1.4 }}>{item}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="fade-up" style={{
          marginTop: 20, padding: '11px 18px', background: '#071228',
          borderLeft: '3px solid rgba(22,85,192,0.5)',
          display: 'flex', alignItems: 'center', gap: 14, animationDelay: '1.2s'
        }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#1655C0', flexShrink: 0 }} />
          <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: '0.68rem', letterSpacing: '0.16em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.32)' }}>
            Stack 100% open-source côté framework · Licences payantes uniquement pour les services cloud et paiement
          </span>
        </div>
      </div>
    </SlideLayout>
  )
}

import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

const SERVICES = [
  {
    categorie: 'COMPUTE & DÉPLOIEMENT',
    color: '#1655C0',
    items: [
      { service: 'AWS ECS Fargate + Certbot', usage: 'Containers serverless — backend API, workers' },
      { service: 'Route 53', usage: 'DNS — gestion du domaine ngondo.cm' },
    ]
  },
  {
    categorie: 'BASE DE DONNÉES & STOCKAGE',
    color: '#E87722',
    items: [
      { service: 'PostgreSQL + PostGIS', usage: 'Base principale + extension PostGIS (géolocalisation)' },
      { service: 'AWS S3', usage: 'Stockage médias — photos, vidéos, archives audio, documents' },
      { service: 'Redis', usage: 'Cache sessions membres, temps réel notifications' },
    ]
  },
  {
    categorie: 'STREAMING & MÉDIAS',
    color: '#1655C0',
    items: [
      { service: 'AWS IVS (Interactive Video Service)', usage: 'Diffusion live multi-caméras cérémonies Ngondo' },
      { service: 'AWS CloudFront', usage: 'CDN mondial — distribution rapide des assets et vidéos' },
    ]
  },
  {
    categorie: 'AUTH, EMAIL & MONITORING',
    color: '#E87722',
    items: [
      { service: 'AWS SES (Simple Email Service)', usage: 'Emails transactionnels — inscription, newsletter privée' },
      { service: 'Ntify', usage: 'Notifications push mobile + alertes événements cérémonies' },
    ]
  },
]

export default function S4_InfraCloud() {
  return (
    <SlideLayout bg="dark">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 24 }}>
          <div>
            <div className="eyebrow fade-up" style={{ color: '#E87722' }}>BESOINS — INFRASTRUCTURE</div>
            <h2 className="oswald fade-up" style={{
              fontSize: 'clamp(2rem, 3.5vw, 3.5rem)', color: '#fff',
              marginTop: 10, lineHeight: 1.1, animationDelay: '0.2s'
            }}>
              Services Cloud<br /><span style={{ color: '#E87722' }}>AWS complets</span>
            </h2>
          </div>
          <div className="fade-up" style={{
            animationDelay: '0.4s', textAlign: 'right',
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.22)', lineHeight: 1.9
          }}>16 services AWS<br />Compute · BDD · Live · Auth</div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '5px 20px' }}>
          {SERVICES.map((cat, i) => (
            <div key={cat.categorie} className="fade-up" style={{
              animationDelay: `${0.3 + i * 0.15}s`,
              borderTop: `2px solid ${cat.color}44`,
              paddingTop: 14
            }}>
              <div className="oswald" style={{
                fontSize: '0.78rem', color: cat.color,
                letterSpacing: '0.1em', marginBottom: 12
              }}>{cat.categorie}</div>
              {cat.items.map((item, j) => (
                <div key={j} style={{
                  display: 'flex', gap: 0, marginBottom: 10,
                  borderBottom: '1px solid rgba(255,255,255,0.05)',
                  paddingBottom: 10
                }}>
                  <div style={{ flexShrink: 0, width: 8, paddingTop: 3 }}>
                    <div style={{ width: 4, height: 4, borderRadius: '50%',
                      background: cat.color, opacity: 0.5, marginTop: 2 }} />
                  </div>
                  <div>
                    <div className="oswald" style={{
                      fontSize: '0.78rem', color: '#fff',
                      letterSpacing: '0.05em', marginBottom: 2
                    }}>{item.service}</div>
                    <div style={{ fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: '0.78rem', color: 'rgba(255,255,255,0.42)', lineHeight: 1.4 }}>{item.usage}</div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="fade-up" style={{
          marginTop: 16, padding: '11px 18px',
          background: 'rgba(22,85,192,0.1)', border: '1px solid rgba(22,85,192,0.3)',
          display: 'flex', alignItems: 'center', gap: 14, animationDelay: '1.2s'
        }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#1655C0', flexShrink: 0 }}>
            <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" />
          </div>
          <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: '0.68rem', letterSpacing: '0.16em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.32)' }}>
            Compte AWS unique · Régions Europe (Paris) + Afrique (Cape Town) · Haute disponibilité Multi-AZ
          </span>
        </div>
      </div>
    </SlideLayout>
  )
}

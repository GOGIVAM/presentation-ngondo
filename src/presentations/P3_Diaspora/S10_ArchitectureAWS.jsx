import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

const LAYERS = [
  { name: 'UTILISATEUR', tech: 'Browser / Mobile App', color: '#fff' },
  { name: 'CDN', tech: 'AWS CloudFront — cache mondial', color: '#E87722' },
  { name: 'COMPUTE', tech: 'AWS ECS Fargate — containers serverless', color: '#1655C0' },
  { name: 'BASE DE DONNÉES', tech: 'AWS RDS Multi-AZ + PostGIS', color: '#1655C0' },
  { name: 'SERVICES', tech: 'AWS IVS (streaming) + S3 (médias) + Cognito (auth)', color: '#E87722' }
]

export default function S10_ArchitectureAWS() {
  return (
    <SlideLayout bg="dark">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>
        <div className="eyebrow fade-up">ARCHITECTURE AWS</div>
        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(1.8rem, 3vw, 3rem)', color: '#fff', marginTop: 16,
          lineHeight: 1.15, maxWidth: '80%', animationDelay: '0.2s'
        }}>
          Une infrastructure <span style={{ color: '#E87722' }}>mondiale</span><br />
          pour un peuple mondial.
        </h2>

        <div style={{ marginTop: 40 }}>
          <svg viewBox="0 0 1000 460" style={{ width: '100%', height: 'auto' }}>
            {LAYERS.map((l, i) => {
              const y = 20 + i * 84
              return (
                <g key={l.name} opacity="0">
                  <animate attributeName="opacity" from="0" to="1"
                    begin={`${0.4 + i * 0.25}s`} dur="0.5s" fill="freeze" />
                  {/* Bloc couche */}
                  <rect x="120" y={y} width="760" height="64" fill="rgba(255,255,255,0.04)"
                    stroke={l.color} strokeOpacity="0.6" strokeWidth="1" />
                  {/* Label couche */}
                  <text x="50" y={y + 38} textAnchor="middle" fontFamily="Oswald" fontSize="11"
                    fill="rgba(255,255,255,0.55)" letterSpacing="2">
                    {String(i + 1).padStart(2, '0')}
                  </text>
                  <text x="140" y={y + 30} fontFamily="Oswald" fontSize="13"
                    fill="rgba(255,255,255,0.85)" letterSpacing="1.5">
                    {l.name}
                  </text>
                  <text x="140" y={y + 52} fontFamily="Barlow Condensed" fontSize="14"
                    fill={l.color}>
                    {l.tech}
                  </text>
                  {/* Flèche vers couche suivante */}
                  {i < LAYERS.length - 1 && (
                    <g>
                      <line x1="500" y1={y + 64} x2="500" y2={y + 84}
                        stroke="#E87722" strokeWidth="1.5"
                        strokeDasharray="20" strokeDashoffset="20">
                        <animate attributeName="stroke-dashoffset" from="20" to="0"
                          dur="0.5s" begin={`${0.9 + i * 0.25}s`} fill="freeze" />
                      </line>
                      <polyline points={`494,${y + 78} 500,${y + 84} 506,${y + 78}`}
                        stroke="#E87722" strokeWidth="1.5" fill="none" opacity="0">
                        <animate attributeName="opacity" from="0" to="1"
                          begin={`${1.2 + i * 0.25}s`} dur="0.3s" fill="freeze" />
                      </polyline>
                    </g>
                  )}
                </g>
              )
            })}
          </svg>
        </div>

        <div className="fade-up" style={{
          marginTop: 16, animationDelay: '2.2s',
          display: 'flex', alignItems: 'center', gap: 16
        }}>
          <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true">
            <circle cx="4" cy="4" r="4" fill="#2E7D32">
              <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" />
            </circle>
          </svg>
          <span style={{
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.35)'
          }}>
            Stack 100% cloud — haute disponibilité mondiale — aucune dépendance fragile
          </span>
        </div>
      </div>
    </SlideLayout>
  )
}
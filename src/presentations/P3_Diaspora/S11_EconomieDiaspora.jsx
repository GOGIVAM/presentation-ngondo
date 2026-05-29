import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

// Canaux de revenus — purement illustratifs, aucun objectif chiffré
const RECURRENT = [
  { name: 'COTISATIONS MEMBERSHIP', value: 'Dès 1 000 F / membre / an',   note: 'symbolique' },
  { name: 'LIVES PREMIUM',          value: 'PPV & replay événements',      note: 'optionnel'  },
  { name: 'PARTENARIATS CORPORATE', value: 'Sur devis, selon intérêt',     note: 'variable'   }
]

const EVENT = [
  { name: 'FINANCEMENT PATRIMONIAL', value: 'Campagnes participatives',    note: 'ponctuel'   },
  { name: 'BILLETTERIE ÉVÉNEMENTS',  value: 'Galas & conférences',         note: 'ponctuel'   }
]

export default function S11_EconomieDiaspora() {
  return (
    <SlideLayout bg="white">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>
        <div className="eyebrow fade-up">MODÈLE ÉCONOMIQUE DIASPORA</div>
        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(1.6rem, 2.6vw, 2.6rem)', color: '#0d1b2e', marginTop: 16,
          lineHeight: 1.15, maxWidth: '85%', animationDelay: '0.2s'
        }}>
          <span style={{ color: '#1655C0' }}>5 canaux</span> de revenus.<br />
          <span style={{ color: '#E87722' }}>Dès 1 000 F CFA</span> par membre.<br />
          <span style={{ color: 'rgba(13,27,46,0.4)', fontSize: '0.65em', fontStyle: 'normal', textTransform: 'none', letterSpacing: 0 }}>Projections purement illustratives.</span>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginTop: 32 }}>
          <div className="fade-up" style={{ animationDelay: '0.4s' }}>
            <div className="oswald" style={{ color: '#1655C0', fontSize: '1rem',
              letterSpacing: '0.12em', marginBottom: 16 }}>
              REVENUS RÉCURRENTS
            </div>
            {RECURRENT.map((r, i) => (
              <div key={r.name} style={{
                padding: '12px 16px', borderBottom: '1px solid rgba(22,85,192,0.1)',
                display: 'grid', gridTemplateColumns: '1fr auto', gap: 16, alignItems: 'center'
              }}>
                <div>
                  <div className="oswald" style={{ color: '#0d1b2e', fontSize: '0.95rem' }}>{r.name}</div>
                  <div style={{ color: 'rgba(13,27,46,0.55)', fontSize: '0.85rem' }}>{r.value}</div>
                </div>
                <div style={{
                  fontFamily: "'Barlow Condensed'", fontWeight: 700,
                  fontSize: '0.7rem', letterSpacing: '0.14em', textTransform: 'uppercase',
                  color: 'rgba(13,27,46,0.3)', padding: '3px 8px',
                  border: '1px solid rgba(13,27,46,0.12)'
                }}>{r.note}</div>
              </div>
            ))}
          </div>

          <div className="fade-up" style={{ animationDelay: '0.6s' }}>
            <div className="oswald" style={{ color: '#E87722', fontSize: '1rem',
              letterSpacing: '0.12em', marginBottom: 16 }}>
              REVENUS ÉVÉNEMENTIELS
            </div>
            {EVENT.map((e, i) => (
              <div key={e.name} style={{
                padding: '12px 16px', borderBottom: '1px solid rgba(22,85,192,0.1)',
                display: 'grid', gridTemplateColumns: '1fr auto', gap: 16, alignItems: 'center'
              }}>
                <div>
                  <div className="oswald" style={{ color: '#0d1b2e', fontSize: '0.95rem' }}>{e.name}</div>
                  <div style={{ color: 'rgba(13,27,46,0.55)', fontSize: '0.85rem' }}>{e.value}</div>
                </div>
                <div style={{
                  fontFamily: "'Barlow Condensed'", fontWeight: 700,
                  fontSize: '0.7rem', letterSpacing: '0.14em', textTransform: 'uppercase',
                  color: 'rgba(13,27,46,0.3)', padding: '3px 8px',
                  border: '1px solid rgba(13,27,46,0.12)'
                }}>{e.note}</div>
              </div>
            ))}
            <div style={{ marginTop: 24, padding: '20px', background: '#071228', borderLeft: '3px solid rgba(232,119,34,0.4)' }}>
              <div style={{
                fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
                fontSize: '0.65rem', letterSpacing: '0.22em', textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.35)'
              }}>PRINCIPE</div>
              <div className="oswald" style={{
                color: 'rgba(255,255,255,0.85)', fontSize: '1.1rem',
                marginTop: 8, lineHeight: 1.4, letterSpacing: '0.03em'
              }}>
                La plateforme n'est pas une tontine.<br />
                La cotisation est symbolique.
              </div>
              <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.78rem', marginTop: 10,
                fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: '0.06em' }}>
                Ces canaux sont illustratifs — aucun engagement financier.
              </div>
            </div>
          </div>
        </div>

        <div className="fade-up" style={{
          marginTop: 24, padding: '12px 24px',
          background: 'rgba(22,85,192,0.06)', border: '1px solid rgba(22,85,192,0.12)',
          animationDelay: '1.4s', textAlign: 'center'
        }}>
          <span style={{
            fontFamily: "'Barlow Condensed'", fontWeight: 700,
            fontSize: '0.75rem', letterSpacing: '0.18em', textTransform: 'uppercase',
            color: 'rgba(13,27,46,0.4)'
          }}>
            5 canaux · diversification · aucun engagement chiffré
          </span>
        </div>
      </div>
    </SlideLayout>
  )
}
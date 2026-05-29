import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'
import imgEncyclopedie from '../../assets/images/encyclopedie.jpg'

const STATUS = [
  { color: '#2E7D32', label: 'VALIDÉ', text: 'Approuvé par l\'autorité du Ngondo. Diffusion publique autorisée.' },
  { color: '#E87722', label: 'EN RÉVISION', text: 'Soumis pour validation. Visible en interne uniquement.' },
  { color: '#8B0000', label: 'RESTREINT', text: 'Contenu sacré non public. Accès réservé aux initiés.' }
]

export default function S5_Encyclopedie() {
  return (
    <SlideLayout bg="white">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>
        <div className="fade-up" style={{
          padding: '18px 28px', background: '#071228',
          borderLeft: '3px solid #8B0000', marginBottom: 32,
          position: 'relative'
        }}>
          <p className="garamond" style={{
            fontSize: 'clamp(1.1rem, 1.8vw, 1.6rem)', color: 'rgba(255,255,255,0.85)',
            fontStyle: 'italic', lineHeight: 1.5, margin: 0
          }}>
            "Les rites, symboles sacrés et pratiques initiatiques ne sont{' '}
            <span style={{ color: '#c5621a' }}>ni vendus, ni diffusés, ni monétisés.</span>"
          </p>
          <div style={{
            marginTop: 10, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.3)'
          }}>
            Charte éditoriale du Ngondo — Principe fondateur
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '50% 50%', gap: 60, height: 'calc(100% - 100px)' }}>
          {/* Mockup fiche encyclopédique */}
          <div className="fade-up" style={{ animationDelay: '0.2s', display: 'flex', alignItems: 'center' }}>
            {/* Mockup fiche encyclopédique avec vraie photo */}
            <div style={{ width: '100%', boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
              border: '1px solid rgba(22,85,192,0.14)', overflow: 'hidden' }}>
              {/* Barre de titre */}
              <div style={{ background: '#071228', padding: '10px 16px',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'Oswald', fontSize: 13, color: '#fff', letterSpacing: '0.1em' }}>
                  ENCYCLOPÉDIE SAWA
                </span>
                <span style={{ background: '#2E7D32', color: '#fff', fontSize: 10,
                  fontFamily: "'Barlow Condensed'", fontWeight: 700, letterSpacing: '0.1em',
                  padding: '3px 10px' }}>
                  ● VALIDÉ
                </span>
              </div>
              {/* Photo réelle */}
              <div style={{ position: 'relative', height: 180, overflow: 'hidden' }}>
                <img src={imgEncyclopedie} alt="Cérémonie du Ngondo"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%' }} />
                <div style={{ position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(255,255,255,0.6) 0%, transparent 50%)' }} />
              </div>
              {/* Contenu fiche */}
              <div style={{ background: '#fff', padding: '16px 18px' }}>
                <div style={{ fontFamily: 'Oswald', fontSize: 20, fontWeight: 700, color: '#0d1b2e' }}>
                  LE NGONDO
                </div>
                <div style={{ fontFamily: "'Barlow Condensed'", fontSize: 12,
                  color: 'rgba(13,27,46,0.5)', marginTop: 2, letterSpacing: '0.05em' }}>
                  Institution culturelle du peuple Sawa
                </div>
                <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {[100, 80, 90, 60].map((w, k) => (
                    <div key={k} style={{ height: 3, width: `${w}%`,
                      background: 'rgba(13,27,46,0.12)', borderRadius: 2 }} />
                  ))}
                </div>
                <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
                  <div style={{ flex: 1, height: 3, background: 'rgba(22,85,192,0.2)', borderRadius: 2 }} />
                  <div style={{ width: '40%', height: 3, background: 'rgba(232,119,34,0.3)', borderRadius: 2 }} />
                </div>
              </div>
            </div>
          </div>

          {/* Droite : statuts */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div className="eyebrow fade-up">ENCYCLOPÉDIE SAWA</div>
            <h2 className="oswald fade-up" style={{
              fontSize: 'clamp(1.6rem, 2.6vw, 2.6rem)', color: '#0d1b2e',
              marginTop: 16, lineHeight: 1.15, animationDelay: '0.2s'
            }}>
              <span style={{ color: '#E87722' }}>50 entrées validées</span> au lancement.
            </h2>
            <p className="fade-up" style={{ color: 'rgba(13,27,46,0.65)', marginTop: 16,
              fontSize: '1.1rem', animationDelay: '0.4s' }}>
              Les autorités traditionnelles gardent le contrôle éditorial total.
            </p>

            <div style={{ marginTop: 32 }}>
              {STATUS.map((s, i) => (
                <div key={s.label} className="fade-up" style={{
                  display: 'flex', gap: 16, padding: '16px 0',
                  borderBottom: '1px solid rgba(22,85,192,0.1)',
                  animationDelay: `${0.6 + i * 0.2}s`
                }}>
                  <div style={{ position: 'relative', flexShrink: 0 }}>
                    <svg width="36" height="36">
                      <circle cx="18" cy="18" r="14" fill={s.color} opacity="0.18">
                        <animate attributeName="r" values="14;18;14" dur="2s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="18" cy="18" r="8" fill={s.color} />
                    </svg>
                  </div>
                  <div>
                    <div className="oswald" style={{ color: s.color, fontSize: '1.05rem' }}>{s.label}</div>
                    <div style={{ color: 'rgba(13,27,46,0.7)', fontSize: '0.95rem', marginTop: 2 }}>
                      {s.text}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  )
}
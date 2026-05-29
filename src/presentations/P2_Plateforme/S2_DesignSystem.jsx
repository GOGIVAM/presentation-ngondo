import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

const SWATCHES = [
  { hex: '#1655C0', name: 'BLEU PRIMAIRE', meaning: 'Eau sacrée du Wouri', light: false },
  { hex: '#071228', name: 'BLEU PROFOND', meaning: 'Nuit, ancestralité', light: false },
  { hex: '#E87722', name: 'ORANGE', meaning: 'Feu des ancêtres', light: false },
  { hex: '#F5F7FA', name: 'NEUTRE', meaning: 'Espace, méditation', light: true }
]

export default function S2_DesignSystem() {
  return (
    <SlideLayout bg="light">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw',
        display: 'grid', gridTemplateColumns: '55% 45%', gap: 60 }}>
        <div>
          <div className="eyebrow fade-up">IDENTITÉ VISUELLE</div>
          <h2 className="oswald fade-up" style={{
            fontSize: 'clamp(1.8rem, 3vw, 3rem)', marginTop: 16, lineHeight: 1.15,
            animationDelay: '0.2s', color: '#0d1b2e'
          }}>
            L'interface parle avant même qu'on la lise.
          </h2>
          <p className="fade-up" style={{
            marginTop: 20, fontSize: '1.2rem', color: 'rgba(13,27,46,0.7)',
            animationDelay: '0.4s'
          }}>
            Bleu de l'eau sacrée. Orange du feu des ancêtres.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, marginTop: 40 }}>
            {SWATCHES.map((s, i) => (
              <div key={s.hex} className="fade-up" style={{ animationDelay: `${0.6 + i * 0.15}s` }}>
                <svg width="100%" height="80" viewBox="0 0 200 80" preserveAspectRatio="none">
                  <rect width="200" height="80" fill={s.hex} stroke={s.light ? '#1655C0' : 'none'} strokeWidth="0.5" />
                  <rect width="200" height="80" fill="none" stroke="#0d1b2e" strokeOpacity="0.06" />
                </svg>
                <div className="oswald" style={{ marginTop: 8, fontSize: '0.95rem', color: '#0d1b2e' }}>
                  {s.name}
                </div>
                <div style={{ fontSize: '0.85rem', color: 'rgba(13,27,46,0.55)' }}>
                  {s.hex} — {s.meaning}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div className="fade-up" style={{ animationDelay: '0.5s' }}>
            <div style={{ fontSize: '0.8rem', textTransform: 'uppercase',
              letterSpacing: '0.16em', color: '#E87722' }}>OSWALD 700</div>
            <div className="oswald" style={{ fontSize: '3.4rem', color: '#0d1b2e', lineHeight: 1 }}>
              NGONDO
            </div>
          </div>
          <div className="fade-up" style={{ marginTop: 24, animationDelay: '0.8s' }}>
            <div style={{ fontSize: '0.8rem', textTransform: 'uppercase',
              letterSpacing: '0.16em', color: '#E87722' }}>BARLOW CONDENSED 400</div>
            <div style={{ fontSize: '1.4rem', color: '#0d1b2e', marginTop: 4 }}>
              L'institution millénaire à l'ère du numérique.
            </div>
          </div>
          <div className="fade-up" style={{ marginTop: 48, animationDelay: '1.1s' }}>
            <div style={{
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
              fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'rgba(13,27,46,0.4)', marginBottom: 14
            }}>
              RÈGLE D'OR DES PROPORTIONS
            </div>
            <svg viewBox="0 0 300 96" style={{ width: '100%' }} aria-hidden="true">
              {/* Barre 60% neutre */}
              <rect x="0" y="0" width="0" height="28" fill="#F5F7FA" stroke="#1655C0" strokeWidth="0.5">
                <animate attributeName="width" from="0" to="180"
                  dur="1.0s" begin="1.2s" fill="freeze" calcMode="spline"
                  keySplines="0.16 1 0.3 1" keyTimes="0;1" />
              </rect>
              <text x="186" y="19" fontFamily="Oswald" fontSize="10" fill="#0d1b2e" letterSpacing="1">
                60% NEUTRE
              </text>
              {/* Barre 30% bleu */}
              <rect x="0" y="34" width="0" height="28" fill="#1655C0">
                <animate attributeName="width" from="0" to="90"
                  dur="1.0s" begin="1.4s" fill="freeze" calcMode="spline"
                  keySplines="0.16 1 0.3 1" keyTimes="0;1" />
              </rect>
              <text x="96" y="53" fontFamily="Oswald" fontSize="10" fill="#1655C0" letterSpacing="1">
                30% BLEU
              </text>
              {/* Barre 10% orange */}
              <rect x="0" y="68" width="0" height="28" fill="#E87722">
                <animate attributeName="width" from="0" to="30"
                  dur="0.8s" begin="1.6s" fill="freeze" calcMode="spline"
                  keySplines="0.16 1 0.3 1" keyTimes="0;1" />
              </rect>
              <text x="36" y="87" fontFamily="Oswald" fontSize="10" fill="#E87722" letterSpacing="1">
                10% ORANGE
              </text>
            </svg>
          </div>
        </div>
      </div>
    </SlideLayout>
  )
}
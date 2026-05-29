import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'
import CameroonMap from '../../components/svg/CameroonMap.jsx'

export default function S4_Villages() {
  return (
    <SlideLayout bg="dark">
      <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '40% 60%' }}>

        {/* ── Colonne gauche : texte ── */}
        <div style={{ padding: '5vh 4vw 5vh 6vw', display: 'flex', flexDirection: 'column', justifyContent: 'center', zIndex: 1 }}>
          <div className="eyebrow fade-up">HISTOIRE DES VILLAGES</div>
          <h2 className="oswald fade-up" style={{
            fontSize: 'clamp(1.8rem, 2.8vw, 2.8rem)', color: '#fff',
            marginTop: 16, lineHeight: 1.15, animationDelay: '0.2s'
          }}>
            <span style={{ color: '#E87722' }}>30 villages</span> documentés<br />
            au lancement.
          </h2>
          <p className="fade-up" style={{
            color: 'rgba(255,255,255,0.70)', marginTop: 18, fontSize: '1rem',
            lineHeight: 1.55, animationDelay: '0.4s'
          }}>
            Chaque fiche : une histoire, une carte, un lignage, des personnalités.
            La mémoire collective enfin <span style={{ color: '#E87722' }}>géolocalisée</span>.
          </p>

          <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 9 }}>
            {[
              { title: 'CARTOGRAPHIE INTERACTIVE', text: 'Chaque village pinpointé sur la carte du littoral.' },
              { title: 'LIGNAGES ET PERSONNALITÉS', text: 'Arbres généalogiques institutionnels et figures historiques.' },
              { title: 'PATRIMOINE GÉOLOCALISÉ', text: 'Sites sacrés, monuments, lieux de mémoire.' }
            ].map((c, i) => (
              <div key={i} className="fade-up" style={{
                padding: '11px 14px', borderLeft: '3px solid #E87722',
                background: 'rgba(255,255,255,0.04)',
                animationDelay: `${0.7 + i * 0.18}s`
              }}>
                <div className="oswald" style={{ color: '#E87722', fontSize: '0.85rem', letterSpacing: '0.08em' }}>{c.title}</div>
                <div style={{ color: 'rgba(255,255,255,0.78)', fontSize: '0.9rem', marginTop: 2 }}>{c.text}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Colonne droite : vraie carte Cameroun (d3-geo + Natural Earth 50m) ── */}
        <div style={{ position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px 24px 12px 8px' }}>
          <CameroonMap />
        </div>
      </div>
    </SlideLayout>
  )
}

import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'
import TriangleNetwork from '../../components/svg/TriangleNetwork.jsx'

export default function S5_Ecosysteme() {
  return (
    <SlideLayout bg="dark">
      <div style={{
        position: 'absolute', inset: 0, padding: '4vh 4vw',
        display: 'grid', gridTemplateColumns: '34% 66%', alignItems: 'center'
      }}>
        {/* ── Texte gauche ── */}
        <div style={{ paddingRight: '2vw' }}>
          <div className="eyebrow fade-up">NGONDO DIGITAL ECOSYSTEM</div>
          <h2 className="oswald fade-up" style={{
            fontSize: 'clamp(2rem, 3.4vw, 3.4rem)', color: '#fff',
            marginTop: 20, lineHeight: 1.15, animationDelay: '0.2s'
          }}>
            Trois plateformes.<br />
            Une identité.<br />
            <span style={{ color: '#E87722' }}>Un écosystème.</span>
          </h2>
          <p className="fade-up" style={{
            marginTop: 28, color: 'rgba(255,255,255,0.65)', fontSize: '1rem',
            lineHeight: 1.65, animationDelay: '0.5s'
          }}>
            Une architecture numérique unique en Afrique centrale,
            pensée pour répondre à chaque besoin du Ngondo :
            institutionnel, opérationnel et mondial.
          </p>

          {/* Légende des 3 plateformes */}
          <div className="fade-up" style={{ marginTop: 32, animationDelay: '0.8s',
            display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { label: 'ngondo.cm',  role: 'INSTITUTIONNEL', color: '#E87722' },
              { label: 'app.ngondo', role: 'OPÉRATIONNEL',   color: '#1655C0' },
              { label: 'diaspora',   role: 'MONDIAL',        color: '#1655C0' },
            ].map(p => (
              <div key={p.label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 8, height: 8,
                  background: p.color, borderRadius: 1, flexShrink: 0 }} />
                <span style={{
                  fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
                  fontSize: '0.75rem', color: p.color, letterSpacing: '0.1em'
                }}>{p.label}</span>
                <span style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: '0.68rem', color: 'rgba(255,255,255,0.28)',
                  letterSpacing: '0.14em', textTransform: 'uppercase'
                }}>{p.role}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Triangle ── */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center',
          height: '100%' }}>
          <TriangleNetwork />
        </div>
      </div>
    </SlideLayout>
  )
}

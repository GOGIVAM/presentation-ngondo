import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

function IconTree() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      <path d="M32,4 L32,40" stroke="#E87722" strokeWidth="2" />
      <path d="M32,12 L20,20 M32,16 L46,22 M32,24 L18,32 M32,28 L48,36" stroke="#E87722" strokeWidth="1.5" />
      <path d="M28,40 Q24,52 28,60 M36,40 Q40,52 36,60" stroke="#E87722" strokeWidth="2" fill="none" />
      <circle cx="32" cy="40" r="3" fill="#E87722" />
    </svg>
  )
}
function IconUpArrow() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      <line x1="32" y1="56" x2="32" y2="14" stroke="#E87722" strokeWidth="2.5">
        <animate attributeName="y2" values="14;10;14" dur="3s" repeatCount="indefinite" />
      </line>
      <polyline points="20,24 32,12 44,24" stroke="#E87722" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="14" y1="58" x2="50" y2="58" stroke="#E87722" strokeWidth="2" />
    </svg>
  )
}
function IconTransmission() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      <circle cx="22" cy="20" r="7" stroke="#E87722" strokeWidth="2" fill="none" />
      <path d="M10,52 Q10,36 22,36 Q34,36 34,52" stroke="#E87722" strokeWidth="2" fill="none" />
      <circle cx="48" cy="28" r="5" stroke="#E87722" strokeWidth="2" fill="none" />
      <path d="M38,52 Q38,42 48,42 Q58,42 58,52" stroke="#E87722" strokeWidth="2" fill="none" />
      <path d="M30,30 Q36,28 42,30" stroke="#E87722" strokeWidth="1.5" fill="none" strokeDasharray="2 2">
        <animate attributeName="stroke-dashoffset" from="0" to="8" dur="2s" repeatCount="indefinite" />
      </path>
    </svg>
  )
}

const NEEDS = [
  { num: '1', Icon: IconTree, title: 'SE RECONNECTER', text: 'À ses racines. À ses villages. À ses ancêtres. Reconstituer le lien interrompu.' },
  { num: '2', Icon: IconUpArrow, title: 'CONTRIBUER', text: 'Financièrement, intellectuellement, culturellement. Donner du sens à la diaspora.' },
  { num: '3', Icon: IconTransmission, title: 'TRANSMETTRE', text: 'À ses enfants nés à l\'étranger. Briser la rupture générationnelle.' }
]

export default function S3_TroisBesoins() {
  return (
    <SlideLayout bg="dark">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>
        <div className="eyebrow fade-up">LES 3 BESOINS FONDAMENTAUX</div>
        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(1.8rem, 3vw, 3rem)', color: '#fff', marginTop: 16,
          lineHeight: 1.15, animationDelay: '0.2s'
        }}>
          Se reconnecter. Contribuer. Transmettre.<br />
          <span style={{ color: '#E87722', fontSize: '0.65em' }}>
            Trois mots. Un seul défi.
          </span>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 32, marginTop: 40, height: 'calc(100% - 220px)' }}>
          {NEEDS.map((n, i) => (
            <div key={n.num} className="fade-up" style={{
              position: 'relative', padding: 28,
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
              animationDelay: `${0.4 + i * 0.25}s`,
              overflow: 'hidden'
            }}>
              {/* Numéro fantôme */}
              <div className="oswald" aria-hidden="true" style={{
                position: 'absolute', right: -8, bottom: -36, fontSize: '12rem',
                color: '#fff', opacity: 0.06, lineHeight: 1, letterSpacing: '-0.04em'
              }}>
                {n.num}
              </div>
              <div style={{ position: 'relative', zIndex: 2 }}>
                <n.Icon />
                <h3 className="oswald" style={{
                  color: '#E87722', fontSize: '1.2rem', marginTop: 20, letterSpacing: '0.08em'
                }}>
                  {n.title}
                </h3>
                <p style={{
                  color: 'rgba(255,255,255,0.7)', marginTop: 12, fontSize: '0.95rem', lineHeight: 1.5
                }}>
                  {n.text}
                </p>
                {/* Citation témoignage */}
                <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                  <p className="garamond" style={{
                    fontStyle: 'italic', fontSize: '0.85rem',
                    color: 'rgba(255,255,255,0.45)', lineHeight: 1.5, margin: 0
                  }}>
                    {[
                      '"Mon fils est né à Lyon. Il ne connaît pas son village."',
                      '"Je veux financer quelque chose qui dure. Pas juste envoyer de l\'argent."',
                      '"Comment lui apprendre le douala sans revenir ?"'
                    ][i]}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideLayout>
  )
}
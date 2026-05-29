import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

const STEPS = [
  { title: 'IDENTITÉ', notif: 'Mbolo ! Bienvenue. Quel est ton nom Sawa ?' }, // TODO_LINGUISTIQUE: salutation en douala à valider avec la cellule Ngondo
  { title: 'VILLAGE', notif: 'Nous avons trouvé ton village. Une histoire t\'attend.' },
  { title: 'MUSIQUE', notif: 'Voici les rythmes de tes ancêtres.' },
  { title: 'HISTOIRE', notif: 'Ton lignage. Tes figures. Ton héritage.' }
]

export default function S4_Onboarding() {
  return (
    <SlideLayout bg="white">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>
        <div className="eyebrow fade-up">ONBOARDING ÉMOTIONNEL</div>
        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(1.8rem, 3vw, 3rem)', color: '#0d1b2e', marginTop: 16,
          lineHeight: 1.15, maxWidth: '80%', animationDelay: '0.2s'
        }}>
          En 4 étapes,<br />
          la plateforme <span style={{ color: '#E87722' }}>vous reconnaît</span>.
        </h2>

        {/* Progress bar SVG */}
        <div style={{ marginTop: 60, position: 'relative' }}>
          <svg viewBox="0 0 1000 60" style={{ width: '100%', height: 60 }} aria-hidden="true">
            <line x1="50" y1="30" x2="950" y2="30" stroke="#F5F7FA" strokeWidth="4" />
            <line x1="50" y1="30" x2="950" y2="30" stroke="#E87722" strokeWidth="4"
              strokeDasharray="900" strokeDashoffset="900">
              <animate attributeName="stroke-dashoffset" from="900" to="0"
                dur="3s" begin="0.6s" fill="freeze" />
            </line>
            {[125, 425, 725, 950].map((x, i) => (
              <g key={i}>
                <circle cx={x} cy="30" r="14" fill="#fff" stroke="#E87722" strokeWidth="3" opacity="0">
                  <animate attributeName="opacity" from="0" to="1"
                    begin={`${0.8 + i * 0.7}s`} dur="0.4s" fill="freeze" />
                </circle>
                <text x={x} y="35" textAnchor="middle" fontFamily="Oswald" fontSize="11"
                  fontWeight="700" fill="#E87722" opacity="0">
                  <animate attributeName="opacity" from="0" to="1"
                    begin={`${0.9 + i * 0.7}s`} dur="0.4s" fill="freeze" />
                  {i + 1}
                </text>
              </g>
            ))}
          </svg>

          {/* Labels étapes */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', marginTop: 12 }}>
            {STEPS.map((s, i) => (
              <div key={s.title} className="fade-up" style={{
                textAlign: 'center', animationDelay: `${1 + i * 0.7}s`
              }}>
                <div className="oswald" style={{ color: '#0d1b2e', fontSize: '1rem', letterSpacing: '0.1em' }}>
                  {s.title}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginTop: 40 }}>
          {STEPS.map((s, i) => (
            <div key={i} className="fade-down" style={{
              padding: '16px 18px',
              background: '#071228',
              color: '#fff',
              fontSize: '0.95rem',
              border: '1px solid rgba(255,255,255,0.1)',
              animationDelay: `${1.3 + i * 0.7}s`
            }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6
              }}>
                <div style={{
                  width: 6, height: 6, borderRadius: '50%', background: '#2E7D32',
                  flexShrink: 0
                }} />
                <div style={{
                  fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
                  fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.4)'
                }}>
                  {['08:14', '08:16', '08:19', '08:22'][i]} · NGONDO.CM
                </div>
              </div>
              <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.85)', lineHeight: 1.4 }}>
                {s.notif}
              </div>
            </div>
          ))}
        </div>

        <div className="fade-up" style={{ marginTop: 32, animationDelay: '4.5s',
          color: 'rgba(13,27,46,0.7)', fontSize: '1.1rem', fontStyle: 'italic' }}>
          À chaque étape : <span style={{ color: '#1655C0', fontWeight: 700 }}>votre village. votre musique. votre histoire.</span>
        </div>
      </div>
    </SlideLayout>
  )
}
import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'
import IconReact from '../../components/svg/IconReact.jsx'

const ARGS = [
  { title: 'COMPOSANTS RÉUTILISABLES', text: 'Une carte ville, un avatar, un badge — partagés à travers les 3 plateformes.' },
  { title: 'SPA PERFORMANCE', text: 'Navigation instantanée. Aucun rechargement de page. UX fluide en continu.' },
  { title: 'ÉCOSYSTÈME MATURE', text: 'Maintenu par Meta, supporté par les recruteurs, documenté à fond.' },
  { title: 'ANIMATIONS FLUIDES', text: 'Transitions SVG, framer-motion natifs — sensation d\'application moderne.' }
]

export default function S9_StackReact() {
  return (
    <SlideLayout bg="light">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>
        <div className="eyebrow fade-up">POURQUOI REACT.JS ?</div>
        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(1.6rem, 2.6vw, 2.6rem)', color: '#0d1b2e', marginTop: 16,
          lineHeight: 1.15, maxWidth: '75%', animationDelay: '0.2s'
        }}>
          React.js n'est pas un choix technologique.<br />
          C'est <span style={{ color: '#E87722' }}>le choix de l'expérience</span>.
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '35% 65%',
          marginTop: 32, gap: 32, alignItems: 'center' }}>
          <div className="fade-up" style={{ animationDelay: '0.4s', display: 'flex', justifyContent: 'center' }}>
            <IconReact size={280} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
            {ARGS.map((a, i) => (
              <div key={a.title} className="fade-up" style={{
                padding: 18, background: '#fff', borderLeft: '3px solid #1655C0',
                animationDelay: `${0.6 + i * 0.15}s`
              }}>
                <div className="oswald" style={{ color: '#0d1b2e', fontSize: '0.95rem', letterSpacing: '0.08em' }}>
                  {a.title}
                </div>
                <p style={{ color: 'rgba(13,27,46,0.7)', marginTop: 6, fontSize: '0.95rem', lineHeight: 1.4 }}>
                  {a.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Comparaison Next.js vs SPA */}
        <div className="fade-up" style={{
          marginTop: 32, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24,
          animationDelay: '1.4s'
        }}>
          <div style={{ padding: '18px 22px', background: '#071228', color: '#fff' }}>
            <div className="oswald" style={{ color: '#E87722', fontSize: '0.85rem', letterSpacing: '0.12em' }}>
              NEXT.JS — NGONDO.CM
            </div>
            <div style={{ marginTop: 8, fontSize: '1rem', lineHeight: 1.4 }}>
              SSR pour le SEO institutionnel, indexation Google, vitrine publique optimisée.
            </div>
          </div>
          <div style={{ padding: '18px 22px', background: '#1655C0', color: '#fff' }}>
            <div className="oswald" style={{ color: '#fff', fontSize: '0.85rem', letterSpacing: '0.12em' }}>
              REACT SPA — DIASPORA.NGONDO.CM
            </div>
            <div style={{ marginTop: 8, fontSize: '1rem', lineHeight: 1.4 }}>
              SPA pour l'expérience membre, dashboard temps réel, fluidité applicative.
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  )
}
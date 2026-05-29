import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

// Tarifs indicatifs — la plateforme n'est pas une tontine, cotisation symbolique
const TIERS = [
  { name: 'SYMPATHISANT',       price: 'GRATUIT',        perk: 'Accès au contenu public et carte diaspora.' },
  { name: 'MEMBRE',             price: '1 000 F/AN',     perk: 'Accès aux événements virtuels et badge officiel.' },
  { name: 'CONTRIBUTEUR',       price: '5 000 F/AN',     perk: 'Live premium, archives complètes, newsletter privée.' },
  { name: 'AMBASSADEUR',        price: '25 000 F/AN',    perk: 'Mention officielle, invitations en présentiel.' },
  { name: 'PARTENAIRE CORPORATE', price: 'SUR DEVIS',    perk: 'Logo, partenariats culturels, événements dédiés.' }
]

export default function S6_Membership() {
  return (
    <SlideLayout bg="white">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>
        <div className="eyebrow fade-up">MEMBERSHIP À PALIERS</div>
        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(1.6rem, 2.6vw, 2.6rem)', color: '#0d1b2e', marginTop: 16,
          lineHeight: 1.15, maxWidth: '70%', animationDelay: '0.2s'
        }}>
          De <span style={{ color: '#1655C0' }}>Sympathisant</span> à{' '}
          <span style={{ color: '#E87722' }}>Partenaire Corporate</span><br />
          — cotisation <span style={{ color: '#1655C0' }}>dès 1 000 F CFA</span>.
        </h2>

        {/* Escalier SVG */}
        <svg viewBox="0 0 1000 360" style={{ width: '100%', marginTop: 32, height: 'auto' }}>
          {TIERS.map((t, i) => {
            const stepW = 180
            const stepH = 56
            const x = 40 + i * stepW
            const y = 320 - (i + 1) * stepH
            return (
              <g key={t.name} opacity="0">
                <animate attributeName="opacity" from="0" to="1"
                  begin={`${0.4 + i * 0.25}s`} dur="0.5s" fill="freeze" />
                {/* Marche */}
                <rect x={x} y={y} width={stepW} height={(i + 1) * stepH}
                  fill={i === 4 ? '#E87722' : '#F5F7FA'}
                  stroke={i === 4 ? '#E87722' : '#1655C0'}
                  strokeOpacity={i === 4 ? 1 : 0.2} strokeWidth="1" />
                {/* Marque Recommandé sur CONTRIBUTEUR (i === 2) */}
                {i === 2 && (
                  <g>
                    <rect x={x + stepW / 2 - 44} y={y - 18} width="88" height="16" rx="2" fill="#E87722" />
                    <text x={x + stepW / 2} y={y - 7} textAnchor="middle"
                      fontFamily="Barlow Condensed" fontSize="9" fontWeight="700"
                      fill="#fff" letterSpacing="1.5">
                      RECOMMANDÉ
                    </text>
                  </g>
                )}
                {/* Label */}
                <text x={x + stepW / 2} y={y + 22} textAnchor="middle"
                  fontFamily="Oswald" fontSize="11" fontWeight="700"
                  fill={i === 4 ? '#fff' : '#0d1b2e'} letterSpacing="1">
                  {t.name.length > 14 ? t.name.split(' ').map((w, k) => (
                    <tspan key={k} x={x + stepW / 2} dy={k === 0 ? 0 : 12}>{w}</tspan>
                  )) : t.name}
                </text>
                <text x={x + stepW / 2} y={y + 50} textAnchor="middle"
                  fontFamily="Oswald" fontSize="14"
                  fill={i === 4 ? '#fff' : '#E87722'} fontWeight="700">
                  {t.price}
                </text>
                {/* Numéro palier */}
                <circle cx={x + stepW - 18} cy={y + 14} r="10"
                  fill={i === 4 ? '#fff' : '#1655C0'} />
                <text x={x + stepW - 18} y={y + 18} textAnchor="middle"
                  fontFamily="Oswald" fontSize="10"
                  fill={i === 4 ? '#E87722' : '#fff'} fontWeight="700">
                  {i + 1}
                </text>
              </g>
            )
          })}
          {/* Ligne objectif */}
          <line x1="40" y1="340" x2="960" y2="340" stroke="#0d1b2e" strokeOpacity="0.2" />
        </svg>

        <div className="fade-up" style={{
          marginTop: 8, animationDelay: '1.8s', display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', padding: '16px 24px', background: '#071228', color: '#fff'
        }}>
          <div>
            <div className="eyebrow" style={{ color: '#E87722' }}>OBJECTIF AN 1</div>
            <div style={{ fontSize: '1.15rem', marginTop: 4 }}>500 membres payants confirmés</div>
          </div>
          <div className="oswald" style={{ fontSize: '2.4rem', color: '#E87722' }}>500</div>
        </div>
      </div>
    </SlideLayout>
  )
}
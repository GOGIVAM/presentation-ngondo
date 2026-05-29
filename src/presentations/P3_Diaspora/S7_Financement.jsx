import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

const MILESTONES = [
  { percent: 20, label: 'AMORÇAGE' },
  { percent: 45, label: 'DÉPLOIEMENT' },
  { percent: 73, label: 'OBJECTIF ACTUEL', current: true },
  { percent: 90, label: 'EXTENSION' },
  { percent: 100, label: 'OBJECTIF FINAL' }
]

export default function S7_Financement() {
  return (
    <SlideLayout bg="dark">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>
        <div className="eyebrow fade-up">FINANCEMENT PATRIMONIAL</div>
        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(1.8rem, 3vw, 3rem)', color: '#fff', marginTop: 16,
          lineHeight: 1.15, maxWidth: '85%', animationDelay: '0.2s'
        }}>
          Style <span style={{ color: '#E87722' }}>Kickstarter</span> — pour préserver<br />
          la culture d'un peuple.
        </h2>
        <p className="fade-up" style={{
          color: 'rgba(255,255,255,0.7)', marginTop: 16, fontSize: '1.2rem',
          animationDelay: '0.4s'
        }}>
          L'impact est visible. Le don est tracé.
        </p>

        {/* Barre de progression */}
        <div style={{ marginTop: 60 }}>
          <svg viewBox="0 0 1000 120" style={{ width: '100%' }}>
            {/* Fond barre */}
            <rect x="0" y="50" width="1000" height="20" fill="rgba(255,255,255,0.08)" rx="10" />
            {/* Barre progression */}
            <rect x="0" y="50" width="0" height="20" fill="#E87722" rx="10">
              <animate attributeName="width" from="0" to="730"
                dur="2s" begin="0.8s" fill="freeze"
                calcMode="spline" keySplines="0.16 1 0.3 1" keyTimes="0;1" />
            </rect>
            {/* Marqueur 73% */}
            <g opacity="0">
              <animate attributeName="opacity" from="0" to="1" begin="2.6s" dur="0.4s" fill="freeze" />
              <circle cx="730" cy="60" r="12" fill="#fff" stroke="#E87722" strokeWidth="3" />
              <text x="730" y="30" textAnchor="middle" fill="#fff"
                fontFamily="Oswald" fontSize="22" fontWeight="700">73%</text>
            </g>
            {/* Jalons */}
            {MILESTONES.map((m, i) => (
              <g key={i} opacity="0">
                <animate attributeName="opacity" from="0" to={m.current ? "0" : "1"}
                  begin={`${1 + i * 0.3}s`} dur="0.4s" fill="freeze" />
                <line x1={m.percent * 10} y1="44" x2={m.percent * 10} y2="76"
                  stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                <text x={m.percent * 10} y="98" textAnchor="middle" fill="rgba(255,255,255,0.7)"
                  fontFamily="Barlow Condensed" fontSize="10" letterSpacing="1.5">
                  {m.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="fade-up" style={{ marginTop: 60, display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)', gap: 32, animationDelay: '2.8s' }}>
          <div>
            <div className="eyebrow">CHIFFRE CLÉ</div>
            <div className="oswald" style={{ color: '#E87722', fontSize: '3rem', marginTop: 6 }}>
              15M<span style={{ fontSize: '0.4em', marginLeft: 6 }}>FCFA</span>
            </div>
            <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.95rem' }}>
              Objectif global an 2
            </div>
          </div>
          <div>
            <div className="eyebrow">DONS TRACÉS</div>
            <div style={{ color: '#fff', fontSize: '1.05rem', marginTop: 12, lineHeight: 1.5 }}>
              Chaque don est associé à un livrable patrimonial documenté et public.
            </div>
          </div>
          <div>
            <div className="eyebrow">IMPACT VISIBLE</div>
            <div style={{ color: '#fff', fontSize: '1.05rem', marginTop: 12, lineHeight: 1.5 }}>
              Galeries, fiches villages, restaurations — financées et signées.
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  )
}
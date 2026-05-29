import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

export default function S2_Realite() {
  return (
    <SlideLayout bg="light">
      {/* Sous-titre conceptuel */}
      <div className="fade-in" style={{
        position: 'absolute', top: '3vh', left: '6vw', right: '6vw', zIndex: 2,
        animationDelay: '0s'
      }}>
        <p className="garamond" style={{
          fontSize: 'clamp(1rem, 1.6vw, 1.4rem)', fontStyle: 'italic',
          color: 'rgba(13,27,46,0.4)', lineHeight: 1.4, margin: 0
        }}>
          L'une parle depuis trois siècles. L'autre n'a pas encore commencé.
        </p>
      </div>

      <div style={{
        position: 'absolute', inset: 0,
        display: 'grid',
        gridTemplateColumns: '60% 40%',
        gridTemplateRows: '1fr 160px',
        padding: '8vh 6vw 5vh'
      }}>
        {/* Gauche */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div className="eyebrow fade-up" style={{ marginBottom: 24 }}>HISTOIRE INSTITUTIONNELLE</div>
          <div className="oswald fade-up" style={{
            fontSize: 'clamp(4rem, 9vw, 9rem)', color: '#1655C0', lineHeight: 1,
            animationDelay: '0.2s'
          }}>
            300<span style={{ fontSize: '0.5em' }}> ANS</span>
          </div>
          <div className="fade-up" style={{
            marginTop: 16, fontSize: '1.4rem', color: 'rgba(13,27,46,0.65)',
            maxWidth: 480, animationDelay: '0.5s'
          }}>
            Une institution culturelle pluriséculaire qui structure le peuple Sawa
            à travers ses rites, ses villages et son autorité traditionnelle.
          </div>
        </div>

        {/* Séparateur SVG */}
        <svg style={{
          position: 'absolute', left: '60%', top: '15%', height: '55%', width: 2,
          overflow: 'visible'
        }} aria-hidden="true">
          <line x1="1" y1="0" x2="1" y2="100%" stroke="#E87722" strokeWidth="2"
            strokeDasharray="400" strokeDashoffset="400">
            <animate attributeName="stroke-dashoffset" from="400" to="0" dur="1.6s"
              begin="0.6s" fill="freeze" />
          </line>
        </svg>

        {/* Droite */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: '4vw' }}>
          <div className="eyebrow fade-up" style={{ marginBottom: 24, animationDelay: '0.9s' }}>
            PRÉSENCE NUMÉRIQUE OFFICIELLE
          </div>
          <div className="oswald fade-up" style={{
            fontSize: 'clamp(4rem, 9vw, 9rem)', color: '#8B0000', lineHeight: 1,
            animationDelay: '1.1s'
          }}>
            0
          </div>
          <div className="fade-up" style={{
            marginTop: 16, fontSize: '1.4rem', color: 'rgba(13,27,46,0.65)',
            maxWidth: 360, animationDelay: '1.4s'
          }}>
            Aucun site institutionnel. Aucune plateforme officielle. Aucun canal
            certifié auprès des fidèles ni de la diaspora.
          </div>
        </div>

        {/* ── Frise temporelle — gridColumn span 2 ── */}
        <div className="fade-up" style={{
          gridColumn: '1 / -1',
          animationDelay: '1.8s',
          borderTop: '1px solid rgba(13,27,46,0.12)',
          paddingTop: 20
        }}>
          <div className="eyebrow" style={{ marginBottom: 14, fontSize: '0.8rem' }}>
            JALONS HISTORIQUES DU NGONDO
          </div>
          <svg
            viewBox="0 0 900 90"
            style={{ width: '100%', height: '100%', maxHeight: 120 }}
            role="img"
            aria-label="Jalons historiques du Ngondo : fondation XVIIIe siècle, traité germano-douala 1884, indépendance 1960, premier Ngondo officiel 1991"
          >
            {/* Ligne de frise */}
            <line x1="20" y1="36" x2="880" y2="36"
              stroke="rgba(22,85,192,0.25)" strokeWidth="2"
              strokeDasharray="860" strokeDashoffset="860">
              <animate attributeName="stroke-dashoffset" from="860" to="0"
                dur="2s" begin="2s" fill="freeze" />
            </line>

            {[
              { x: 20,  date: '~XVIIIe s.', label: 'Fondation des premiers lignages Sawa' },
              { x: 290, date: '1884',        label: 'Traité de protectorat germano-douala' },
              { x: 560, date: '1960',        label: 'Indépendance du Cameroun' },
              { x: 830, date: '1991',        label: 'Premier Ngondo officiel post-indépendance' },
            ].map((pt, i) => (
              <g key={i} opacity="0">
                <animate attributeName="opacity" from="0" to="1"
                  begin={`${2.2 + i * 0.3}s`} dur="0.5s" fill="freeze" />

                {/* Dot */}
                <circle cx={pt.x} cy="36" r={i === 3 ? 9 : 7}
                  fill={i === 3 ? '#E87722' : '#1655C0'} />
                <circle cx={pt.x} cy="36" r={i === 3 ? 4 : 3} fill="#fff" />

                {/* Date label — above line */}
                <text x={pt.x} y="20" textAnchor="middle"
                  fontFamily="Oswald" fontSize="13" fontWeight="700"
                  fill={i === 3 ? '#E87722' : '#1655C0'} letterSpacing="0.5">
                  {pt.date}
                </text>

                {/* Event label — below line */}
                <text x={pt.x} y="58" textAnchor="middle"
                  fontFamily="Barlow Condensed" fontSize="11" fontWeight="600"
                  fill="rgba(13,27,46,0.6)" letterSpacing="0.3">
                  {pt.label}
                </text>

                {/* Tick */}
                <line x1={pt.x} y1="30" x2={pt.x} y2="43"
                  stroke={i === 3 ? '#E87722' : '#1655C0'} strokeWidth="2" />
              </g>
            ))}
          </svg>
        </div>
      </div>
    </SlideLayout>
  )
}

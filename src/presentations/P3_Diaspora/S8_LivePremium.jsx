import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'
import imgFete from '../../assets/images/fete.jpg'

const CAMERAS = [
  { label: 'CAM 1', sublabel: 'WOURI',              x: 120, y: 96  },
  { label: 'CAM 2', sublabel: 'BERGE',              x: 512, y: 96  },
  { label: 'CAM 3', sublabel: 'PIROGUES',           x: 120, y: 282 },
  { label: 'CAM 4', sublabel: 'TRIBUNE OFFICIELLE', x: 512, y: 282 },
]

const CHAT = [
  { user: '@Mukala',  msg: 'Première fois que je vois la cérémonie depuis Bruxelles. Émouvant.' },
  { user: '@Ekambi',  msg: 'La pirogue du chef vient d\'entrer dans le Wouri !' },
  { user: '@Njoh',    msg: 'Les sous-titres douala sont parfaits. Merci.' },
]

const QUALITIES = ['480p', '720p', '1080p', '4K']

export default function S8_LivePremium() {
  return (
    <SlideLayout bg="dark">
      <div style={{ position: 'absolute', inset: 0, padding: '4vh 5vw' }}>
        <div className="eyebrow fade-up">LIVE IMMERSIF PREMIUM</div>
        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(1.6rem, 2.6vw, 2.6rem)', color: '#fff', marginTop: 12,
          lineHeight: 1.15, maxWidth: '65%', animationDelay: '0.2s'
        }}>
          Le Ngondo dans <span style={{ color: '#E87722' }}>votre salon</span>.
        </h2>

        <div style={{ marginTop: 16, display: 'flex', justifyContent: 'center' }}>
          <svg viewBox="0 0 1060 560" style={{ width: '100%', maxWidth: 1060 }}>
            {/* Châssis de l'interface streaming */}
            <rect x="60" y="0" width="940" height="530" fill="#08112a"
              stroke="#1655C0" strokeOpacity="0.25" strokeWidth="1" rx="6" />

            {/* Barre de titre */}
            <rect x="60" y="0" width="940" height="42" fill="#071228" rx="6" />
            <rect x="60" y="28" width="940" height="14" fill="#071228" />

            <text x="80" y="26" fontFamily="Oswald" fontSize="13" fill="#fff" letterSpacing="2">
              NGONDO LIVE
            </text>

            {/* Badge LIVE pulsant */}
            <g transform="translate(870, 9)">
              <rect width="68" height="24" fill="#8B0000" rx="3" />
              <circle cx="13" cy="12" r="4.5" fill="#ff4444">
                <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite" />
              </circle>
              <text x="38" y="16" textAnchor="middle" fontFamily="Oswald"
                fontSize="11" fill="#fff" fontWeight="700">LIVE</text>
            </g>

            {/* Compteur viewers */}
            <text x="952" y="26" fontFamily="Barlow Condensed" fontSize="11"
              fill="rgba(255,255,255,0.75)" textAnchor="end">
              1 247 spectateurs
            </text>

            {/* 4 vignettes caméras */}
            {CAMERAS.map((cam, i) => (
              <g key={i}>
                {/* Photo réelle en fond — clipper à la vignette */}
                <clipPath id={`cam-clip-${i}`}>
                  <rect x={cam.x} y={cam.y} width="380" height="168" />
                </clipPath>
                <image href={imgFete} x={cam.x} y={cam.y} width="380" height="168"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath={`url(#cam-clip-${i})`}
                  style={{ filter: `hue-rotate(${i * 5}deg) brightness(${0.65 + i * 0.07})` }}
                />
                {/* Overlay sombre */}
                <rect x={cam.x} y={cam.y} width="380" height="168"
                  fill="rgba(7,18,40,0.45)" />
                {/* Lignes de scan (effet broadcast) */}
                {[0, 1, 2, 3, 4].map(j => (
                  <line key={j}
                    x1={cam.x} y1={cam.y + 26 + j * 28}
                    x2={cam.x + 380} y2={cam.y + 26 + j * 28}
                    stroke="#fff" strokeOpacity="0.04" strokeWidth="1" />
                ))}

                {/* Barre de label */}
                <rect x={cam.x} y={cam.y} width="380" height="26" fill="rgba(7,18,40,0.82)" />
                <text x={cam.x + 12} y={cam.y + 17} fontFamily="Oswald"
                  fontSize="11" fill="#E87722" letterSpacing="1.5">
                  {cam.label} — {cam.sublabel}
                </text>

                {/* Indicateur transmission */}
                <circle cx={cam.x + 364} cy={cam.y + 14} r="4" fill="#2E7D32">
                  <animate attributeName="opacity" values="1;0.3;1"
                    dur="2.2s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
                </circle>
              </g>
            ))}

            {/* Barre de progression vidéo */}
            <rect x="60" y="462" width="940" height="4" fill="rgba(255,255,255,0.08)" />
            <rect x="60" y="462" width="376" height="4" fill="#E87722" />
            <circle cx="436" cy="464" r="5" fill="#E87722" />
            <text x="80" y="480" fontFamily="Barlow Condensed" fontSize="10"
              fill="rgba(255,255,255,0.5)">38:12</text>
            <text x="980" y="480" fontFamily="Barlow Condensed" fontSize="10"
              fill="rgba(255,255,255,0.5)" textAnchor="end">1:44:30</text>

            {/* Sélecteur qualité */}
            <g transform="translate(680, 470)">
              {QUALITIES.map((q, i) => (
                <g key={q} transform={`translate(${i * 64}, 0)`}>
                  <rect width="58" height="20" rx="2"
                    fill={q === '1080p' ? '#1655C0' : 'rgba(255,255,255,0.06)'}
                    stroke={q === '1080p' ? '#1655C0' : 'rgba(255,255,255,0.12)'}
                    strokeWidth="1"
                  />
                  <text x="29" y="13" textAnchor="middle"
                    fontFamily="Barlow Condensed" fontSize="10"
                    fill={q === '1080p' ? '#fff' : 'rgba(255,255,255,0.55)'} fontWeight="600">
                    {q}
                  </text>
                </g>
              ))}
            </g>

            {/* Zone chat — fond */}
            <rect x="60" y="490" width="940" height="40" fill="rgba(0,0,0,0.2)" />

            {/* Sous-titres */}
            <text x="80" y="507" fontFamily="Barlow Condensed" fontSize="11"
              fill="rgba(255,255,255,0.6)">SOUS-TITRES :</text>
            <text x="165" y="507" fontFamily="Barlow Condensed" fontSize="11"
              fill="#E87722" fontWeight="700">DOUALA / FR / EN</text>

            {/* Séparateur */}
            <line x1="290" y1="494" x2="290" y2="526" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

            {/* Messages chat avec fade-in en cascade */}
            {CHAT.map((msg, i) => (
              <g key={i} opacity="0">
                <animate attributeName="opacity" from="0" to="1"
                  begin={`${1.5 + i * 0.6}s`} dur="0.5s" fill="freeze" />
                <text
                  x={300 + i * 250}
                  y="507"
                  fontFamily="Barlow Condensed"
                  fontSize="10"
                  fill="#E87722"
                  fontWeight="700"
                >
                  {msg.user}
                </text>
                <text
                  x={300 + i * 250}
                  y="520"
                  fontFamily="Barlow Condensed"
                  fontSize="10"
                  fill="rgba(255,255,255,0.7)"
                >
                  {msg.msg.length > 32 ? msg.msg.substring(0, 32) + '…' : msg.msg}
                </text>
              </g>
            ))}

            {/* Annotations features latérales — gauche */}
            {[
              { y: 165, label: '4 CAMÉRAS SIMULTANÉES' },
              { y: 298, label: 'SOUS-TITRES TRILINGUES' },
            ].map((a, i) => (
              <g key={i} opacity="0">
                <animate attributeName="opacity" from="0" to="1"
                  begin={`${1 + i * 0.5}s`} dur="0.6s" fill="freeze" />
                <line x1="20" y1={a.y} x2="58" y2={a.y}
                  stroke="#E87722" strokeWidth="1"
                  strokeDasharray="40" strokeDashoffset="40">
                  <animate attributeName="stroke-dashoffset" from="40" to="0"
                    dur="0.6s" begin={`${1.1 + i * 0.5}s`} fill="freeze" />
                </line>
                <text x="16" y={a.y - 6} textAnchor="end"
                  fontFamily="Oswald" fontSize="10" fill="#E87722" letterSpacing="1">
                  {a.label}
                </text>
              </g>
            ))}

            {/* Annotations features — droite */}
            {[
              { y: 165, label: 'COMMENTAIRES CULTURELS' },
              { y: 298, label: 'CHAT MODÉRÉ EN DIRECT' },
            ].map((a, i) => (
              <g key={i} opacity="0">
                <animate attributeName="opacity" from="0" to="1"
                  begin={`${1.3 + i * 0.5}s`} dur="0.6s" fill="freeze" />
                <line x1="1002" y1={a.y} x2="1002" y2={a.y}
                  stroke="#E87722" strokeWidth="1" />
                <line x1="1002" y1={a.y} x2="1040" y2={a.y}
                  stroke="#E87722" strokeWidth="1"
                  strokeDasharray="40" strokeDashoffset="40">
                  <animate attributeName="stroke-dashoffset" from="40" to="0"
                    dur="0.6s" begin={`${1.4 + i * 0.5}s`} fill="freeze" />
                </line>
                <text x="1044" y={a.y + 4}
                  fontFamily="Oswald" fontSize="10" fill="#E87722" letterSpacing="1">
                  {a.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="fade-up" style={{
          marginTop: 10, animationDelay: '3s',
          display: 'flex', justifyContent: 'flex-end', gap: 24
        }}>
          {['SOUS-TITRES DOUALA/FR/EN', 'REPLAY 30 JOURS', 'PPV ÉVÉNEMENTIEL'].map(f => (
            <span key={f} style={{
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
              fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.3)'
            }}>{f}</span>
          ))}
        </div>
      </div>
    </SlideLayout>
  )
}

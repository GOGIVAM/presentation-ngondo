import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

const DEPTHS = [
  { label: 'EXPRESS',  percent: 30, desc: "3 minutes — l'essentiel"         },
  { label: 'COMPLET',  percent: 65, desc: '12 minutes — analyse approfondie' },
  { label: 'INTÉGRAL', percent: 95, desc: '30+ minutes — récit complet'      },
]

// Waveform bar heights for podcast (deterministic)
const WAVE = [14,20,28,18,34,24,40,30,22,38,28,16,36,26,20,32,18,38,24,30]

export default function S7_Media() {
  return (
    <SlideLayout bg="white">
      <div style={{
        position: 'absolute', inset: 0, padding: '5vh 6vw',
        display: 'grid', gridTemplateColumns: '57% 43%', gap: 32
      }}>

        {/* ── Grille de 4 cartes réalistes ── */}
        <div className="fade-up" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg viewBox="0 0 500 490" style={{ width: '100%', maxWidth: 500 }}>
            <defs>
              <filter id="sm-card-shadow" x="-8%" y="-8%" width="116%" height="116%">
                <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="rgba(13,27,46,0.12)" />
              </filter>
              <filter id="sm-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="3" result="b"/>
                <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
              {/* Photo placeholder gradients */}
              <linearGradient id="sm-ph1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1655C0" stopOpacity="0.55"/>
                <stop offset="100%" stopColor="#071228" stopOpacity="0.8"/>
              </linearGradient>
              <linearGradient id="sm-ph2" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#E87722" stopOpacity="0.45"/>
                <stop offset="100%" stopColor="#0d2a5e" stopOpacity="0.6"/>
              </linearGradient>
              <linearGradient id="sm-ph3" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#0d2a5e" stopOpacity="0.7"/>
                <stop offset="100%" stopColor="#1655C0" stopOpacity="0.3"/>
              </linearGradient>
              <linearGradient id="sm-vidoverlay" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#071228" stopOpacity="0.2"/>
                <stop offset="100%" stopColor="#071228" stopOpacity="0.7"/>
              </linearGradient>
            </defs>

            {/* ── Hub central ── */}
            <circle cx="250" cy="242" r="36" fill="#071228" filter="url(#sm-glow)"/>
            <circle cx="250" cy="242" r="36" fill="none" stroke="#E87722" strokeWidth="1.2" strokeDasharray="4 3"/>
            <text x="250" y="238" textAnchor="middle"
              fontFamily="Oswald" fontSize="11" fontWeight="700" fill="#E87722" letterSpacing="1">NGONDO</text>
            <text x="250" y="252" textAnchor="middle"
              fontFamily="Barlow Condensed" fontSize="8.5" fill="rgba(255,255,255,0.45)" letterSpacing="1.2">DIGITAL</text>

            {/* ── Lignes de connexion hub → cartes ── */}
            {[
              [250, 206, 198, 145], // hub → article (bas-droite)
              [280, 228, 315,  70], // hub → podcast
              [220, 258, 198, 336], // hub → galerie
              [280, 258, 315, 336], // hub → video
            ].map(([x1,y1,x2,y2], i) => (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="rgba(232,119,34,0.25)" strokeWidth="1"
                strokeDasharray="4 3"/>
            ))}

            {/* ══ CARD 1 — ARTICLE (top-left) ══ */}
            <g opacity="0">
              <animate attributeName="opacity" from="0" to="1" begin="0.3s" dur="0.5s" fill="freeze"/>
              <g filter="url(#sm-card-shadow)">
                <rect x="10" y="10" width="186" height="130" rx="3" fill="white"/>
                {/* accent top */}
                <rect x="10" y="10" width="186" height="3" rx="1" fill="#1655C0"/>
                {/* category pill */}
                <rect x="18" y="22" width="52" height="15" rx="7" fill="rgba(22,85,192,0.1)"/>
                <text x="44" y="33" textAnchor="middle" fontFamily="Barlow Condensed"
                  fontSize="8" fontWeight="700" fill="#1655C0" letterSpacing="0.8">CULTURE</text>
                {/* Headline */}
                <rect x="18" y="44" width="162" height="8" rx="1" fill="rgba(13,27,46,0.85)"/>
                <rect x="18" y="56" width="120" height="8" rx="1" fill="rgba(13,27,46,0.75)"/>
                {/* Body lines */}
                <rect x="18" y="72" width="162" height="4.5" rx="1" fill="rgba(13,27,46,0.18)"/>
                <rect x="18" y="80" width="148" height="4.5" rx="1" fill="rgba(13,27,46,0.18)"/>
                <rect x="18" y="88" width="135" height="4.5" rx="1" fill="rgba(13,27,46,0.14)"/>
                {/* Footer */}
                <line x1="18" y1="102" x2="188" y2="102" stroke="rgba(13,27,46,0.08)" strokeWidth="1"/>
                <rect x="18" y="108" width="42" height="14" rx="2" fill="rgba(22,85,192,0.08)"/>
                <text x="39" y="118" textAnchor="middle" fontFamily="Barlow Condensed"
                  fontSize="8" fontWeight="700" fill="#1655C0" letterSpacing="0.8">EXPRESS</text>
                <text x="75" y="118" fontFamily="Barlow Condensed"
                  fontSize="8" fill="rgba(13,27,46,0.38)">3 min de lecture</text>
              </g>
              {/* Label */}
              <text x="103" y="154" textAnchor="middle" fontFamily="Oswald"
                fontSize="9" fill="rgba(13,27,46,0.35)" letterSpacing="2">ARTICLE</text>
            </g>

            {/* ══ CARD 2 — PODCAST (top-right) ══ */}
            <g opacity="0">
              <animate attributeName="opacity" from="0" to="1" begin="0.5s" dur="0.5s" fill="freeze"/>
              <g filter="url(#sm-card-shadow)">
                <rect x="305" y="10" width="186" height="130" rx="3" fill="#0d1b2e"/>
                {/* cover mini */}
                <rect x="318" y="18" width="38" height="38" rx="2" fill="#1655C0"/>
                <text x="337" y="40" textAnchor="middle" fontFamily="Oswald"
                  fontSize="8" fill="rgba(255,255,255,0.6)">NG</text>
                {/* episode info */}
                <rect x="364" y="22" width="118" height="7" rx="1" fill="rgba(255,255,255,0.7)"/>
                <rect x="364" y="33" width="80" height="5" rx="1" fill="rgba(255,255,255,0.3)"/>
                <rect x="364" y="42" width="48" height="5" rx="1" fill="rgba(232,119,34,0.55)"/>
                {/* Waveform */}
                {WAVE.map((h, wi) => (
                  <rect key={wi}
                    x={318 + wi * 8.4} y={72 + (40 - h) / 2}
                    width="5" height={h} rx="2"
                    fill={wi < 9 ? '#E87722' : 'rgba(255,255,255,0.18)'}
                    opacity={wi < 9 ? 1 : 0.7}/>
                ))}
                {/* Progress bar */}
                <rect x="318" y="100" width="162" height="3" rx="1.5" fill="rgba(255,255,255,0.1)"/>
                <rect x="318" y="100" width="72" height="3" rx="1.5" fill="#E87722"/>
                <circle cx="390" cy="101.5" r="5" fill="#E87722"/>
                {/* time */}
                <text x="318" y="118" fontFamily="Barlow Condensed"
                  fontSize="8" fill="rgba(255,255,255,0.35)">14:32</text>
                <text x="480" y="118" textAnchor="end" fontFamily="Barlow Condensed"
                  fontSize="8" fill="rgba(255,255,255,0.22)">32:10</text>
              </g>
              <text x="398" y="154" textAnchor="middle" fontFamily="Oswald"
                fontSize="9" fill="rgba(13,27,46,0.35)" letterSpacing="2">PODCAST</text>
            </g>

            {/* ══ CARD 3 — GALERIE (bottom-left) ══ */}
            <g opacity="0">
              <animate attributeName="opacity" from="0" to="1" begin="0.7s" dur="0.5s" fill="freeze"/>
              <g filter="url(#sm-card-shadow)">
                <rect x="10" y="330" width="186" height="130" rx="3" fill="white"/>
                <rect x="10" y="330" width="186" height="3" rx="1" fill="#E87722"/>
                {/* Featured image */}
                <rect x="18" y="342" width="110" height="72" rx="2" fill="url(#sm-ph1)"/>
                {/* Photo texture lines */}
                <line x1="18" y1="378" x2="128" y2="378" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
                <line x1="68" y1="342" x2="68" y2="414" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
                {/* Thumbnails grid */}
                <rect x="134" y="342" width="54" height="33" rx="2" fill="url(#sm-ph2)"/>
                <rect x="134" y="381" width="54" height="33" rx="2" fill="url(#sm-ph3)"/>
                {/* Overlay count */}
                <rect x="134" y="381" width="54" height="33" rx="2" fill="rgba(7,18,40,0.5)"/>
                <text x="161" y="402" textAnchor="middle" fontFamily="Oswald"
                  fontSize="12" fontWeight="700" fill="rgba(255,255,255,0.85)">+24</text>
                {/* Caption */}
                <rect x="18" y="423" width="100" height="6" rx="1" fill="rgba(13,27,46,0.55)"/>
                <rect x="18" y="433" width="72" height="5" rx="1" fill="rgba(13,27,46,0.22)"/>
              </g>
              <text x="103" y="474" textAnchor="middle" fontFamily="Oswald"
                fontSize="9" fill="rgba(13,27,46,0.35)" letterSpacing="2">GALERIE</text>
            </g>

            {/* ══ CARD 4 — VIDÉO (bottom-right) ══ */}
            <g opacity="0">
              <animate attributeName="opacity" from="0" to="1" begin="0.9s" dur="0.5s" fill="freeze"/>
              <g filter="url(#sm-card-shadow)">
                <rect x="305" y="330" width="186" height="130" rx="3" fill="#071228"/>
                {/* 16:9 thumbnail area */}
                <rect x="305" y="330" width="186" height="98" rx="3" fill="#0d2a5e"/>
                {/* Faux image texture */}
                <rect x="305" y="330" width="186" height="98" fill="url(#sm-ph1)" opacity="0.7"/>
                {/* Gradient overlay bas */}
                <rect x="305" y="370" width="186" height="58" fill="url(#sm-vidoverlay)"/>
                {/* Play button */}
                <circle cx="398" cy="378" r="20" fill="rgba(232,119,34,0.9)"/>
                <polygon points="393,370 393,386 411,378" fill="white"/>
                {/* Duration badge */}
                <rect x="466" y="336" width="21" height="13" rx="2" fill="rgba(0,0,0,0.65)"/>
                <text x="476.5" y="346" textAnchor="middle" fontFamily="Barlow Condensed"
                  fontSize="7.5" fill="white" fontWeight="700">28:4</text>
                {/* Bottom info */}
                <rect x="313" y="434" width="148" height="6.5" rx="1" fill="rgba(255,255,255,0.65)"/>
                <rect x="313" y="444" width="90" height="5" rx="1" fill="rgba(255,255,255,0.25)"/>
                <rect x="408" y="443" width="38" height="14" rx="2" fill="rgba(232,119,34,0.2)"/>
                <text x="427" y="453" textAnchor="middle" fontFamily="Barlow Condensed"
                  fontSize="8" fontWeight="700" fill="#E87722" letterSpacing="0.5">HD</text>
              </g>
              <text x="398" y="474" textAnchor="middle" fontFamily="Oswald"
                fontSize="9" fill="rgba(13,27,46,0.35)" letterSpacing="2">VIDÉO</text>
            </g>
          </svg>
        </div>

        {/* ── Droite : texte ── */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div className="eyebrow fade-up">MÉDIA CULTUREL</div>
          <h2 className="oswald fade-up" style={{
            fontSize: 'clamp(1.6rem, 2.4vw, 2.4rem)', color: '#0d1b2e',
            marginTop: 16, lineHeight: 1.15, animationDelay: '0.2s'
          }}>
            Un article. Un podcast.<br />
            Une galerie. Une vidéo.<br />
            <span style={{ color: '#E87722' }}>Trois profondeurs de lecture.</span>
          </h2>

          <div style={{ marginTop: 32 }}>
            {DEPTHS.map((d, i) => (
              <div key={d.label} className="fade-up" style={{
                padding: '14px 0', borderBottom: '1px solid rgba(22,85,192,0.1)',
                animationDelay: `${0.8 + i * 0.2}s`
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
                    <circle cx="22" cy="22" r="18" stroke="#F5F7FA" strokeWidth="4" fill="none"/>
                    <circle cx="22" cy="22" r="18" stroke="#E87722" strokeWidth="4" fill="none"
                      strokeLinecap="round" strokeDasharray="0 113.1"
                      transform="rotate(-90 22 22)">
                      <animate attributeName="stroke-dasharray"
                        from="0 113.1" to={`${d.percent * 1.131} 113.1`}
                        dur="1.5s" begin={`${1 + i * 0.2}s`}
                        fill="freeze" calcMode="spline"
                        keySplines="0.16 1 0.3 1" keyTimes="0;1"/>
                    </circle>
                  </svg>
                  <div>
                    <div className="oswald" style={{ color: '#0d1b2e', fontSize: '1.05rem' }}>{d.label}</div>
                    <div style={{ color: 'rgba(13,27,46,0.65)', fontSize: '0.95rem' }}>{d.desc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </SlideLayout>
  )
}

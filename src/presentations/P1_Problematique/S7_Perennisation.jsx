import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'
import imgAutorite from '../../assets/images/autorite.jpg'

const ACTIONS = [
  { num: '01', title: 'ARCHIVE AUDIO-VIDÉO', text: 'Captation des cérémonies et témoignages des aînés.' },
  { num: '02', title: 'GÉNÉALOGIES DIGITALES', text: 'Cartographie des lignages sur 5 générations minimum.' },
  { num: '03', title: 'TRANSMISSION SCOLAIRE', text: 'Contenus adaptés, accessibles aux enfants de la diaspora.' },
]

export default function S7_Perennisation() {
  return (
    <SlideLayout bg="white">
      <div style={{
        position: 'absolute', inset: 0,
        display: 'grid', gridTemplateColumns: '55% 45%',
        alignItems: 'stretch'
      }}>
        {/* ── Colonne gauche ── */}
        <div style={{ padding: '6vh 4vw 6vh 6vw', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div className="eyebrow fade-up" style={{ marginBottom: 28 }}>PÉRENNISATION</div>

          <p className="fade-up" style={{
            fontSize: 'clamp(0.9rem, 1.3vw, 1.15rem)',
            color: 'rgba(13,27,46,0.5)', lineHeight: 1.6,
            fontFamily: "'Barlow Condensed', sans-serif",
            animationDelay: '0.2s', marginBottom: 28
          }}>
            Numériser n'est pas moderniser pour l'image.
          </p>

          {/* Pull-quote */}
          <div className="fade-up" style={{ animationDelay: '0.5s', position: 'relative', marginBottom: 36 }}>
            <div aria-hidden="true" style={{
              position: 'absolute', left: -20, top: -16,
              fontFamily: "'EB Garamond', Georgia, serif",
              fontSize: '5rem', lineHeight: 1, color: '#E87722', opacity: 0.18,
              userSelect: 'none'
            }}>"</div>
            <h2 className="oswald" style={{
              fontSize: 'clamp(1.7rem, 3vw, 3rem)', color: '#0d1b2e',
              lineHeight: 1.18, letterSpacing: '-0.01em', maxWidth: 480
            }}>
              C'est assurer que dans{' '}
              <span style={{ color: '#E87722' }}>200 ans</span>,
              un enfant Sawa pourra encore entendre{' '}
              la voix de ses ancêtres.
            </h2>
          </div>

          {/* Attribution */}
          <div className="fade-up" style={{ animationDelay: '0.9s', display: 'flex', alignItems: 'center', gap: 14, marginBottom: 36 }}>
            <svg width="32" height="1" viewBox="0 0 32 1" aria-hidden="true">
              <line x1="0" y1="0.5" x2="32" y2="0.5" stroke="#E87722" strokeWidth="1" />
            </svg>
            <span style={{
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
              fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'rgba(13,27,46,0.4)'
            }}>
              NGONDO DIGITAL — MISSION
            </span>
          </div>

          {/* 3 actions concrètes */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {ACTIONS.map((a, i) => (
              <div key={a.num} className="fade-up" style={{
                display: 'flex', gap: 14, alignItems: 'flex-start',
                animationDelay: `${1.1 + i * 0.18}s`
              }}>
                <div className="oswald" style={{
                  fontSize: '1.4rem', color: '#E87722', opacity: 0.4,
                  lineHeight: 1, minWidth: 32
                }}>{a.num}</div>
                <div>
                  <div className="oswald" style={{ fontSize: '0.9rem', color: '#0d1b2e', letterSpacing: '0.06em' }}>
                    {a.title}
                  </div>
                  <div style={{ fontFamily: "'Barlow Condensed'", fontSize: '0.9rem', color: 'rgba(13,27,46,0.55)', marginTop: 2 }}>
                    {a.text}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Colonne droite : photo + mandala ── */}
        <div className="fade-in" style={{ position: 'relative', overflow: 'hidden', animationDelay: '0.3s' }}>
          {/* Photo de fond */}
          <img src={imgAutorite} alt="Autorité du Ngondo — cérémonie"
            style={{
              position: 'absolute', inset: 0, width: '100%', height: '100%',
              objectFit: 'cover', objectPosition: 'center 20%',
              opacity: 0.48
            }}
          />
          {/* Overlay dégradé */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(135deg, rgba(245,247,250,0.7) 0%, rgba(245,247,250,0.2) 100%)'
          }} />

          {/* Mandala centré */}
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16
          }}>
            <svg width="440" height="440" viewBox="0 0 260 260"
              aria-label="Mandala Sawa — motifs entrelacés symbolisant la continuité" role="img">

              {/* Anneau extérieur tournant */}
              <g>
                <animateTransform attributeName="transform" type="rotate"
                  from="0 130 130" to="360 130 130" dur="80s" repeatCount="indefinite" />
                <circle cx="130" cy="130" r="122" stroke="#1655C0" strokeWidth="0.8" fill="none" strokeOpacity="0.3" />
                {Array.from({ length: 12 }, (_, i) => {
                  const a = (i * 30) * Math.PI / 180
                  const x1 = 130 + 116 * Math.cos(a), y1 = 130 + 116 * Math.sin(a)
                  const x2 = 130 + 122 * Math.cos(a), y2 = 130 + 122 * Math.sin(a)
                  return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                    stroke="#1655C0" strokeWidth="1.5" strokeOpacity="0.5" />
                })}
              </g>

              {/* Anneau médian en sens inverse */}
              <g>
                <animateTransform attributeName="transform" type="rotate"
                  from="360 130 130" to="0 130 130" dur="40s" repeatCount="indefinite" />
                <circle cx="130" cy="130" r="96" stroke="#E87722" strokeWidth="0.8" fill="none" strokeOpacity="0.5" />
                {[0, 60, 120, 180, 240, 300].map(deg => {
                  const rad = deg * Math.PI / 180
                  const cx = 130 + 72 * Math.cos(rad), cy = 130 + 72 * Math.sin(rad)
                  const px = 130 + 96 * Math.cos(rad), py = 130 + 96 * Math.sin(rad)
                  const lx1 = 130 + 48 * Math.cos(rad), ly1 = 130 + 48 * Math.sin(rad)
                  const lx2 = cx + 14 * Math.cos(rad + Math.PI / 2)
                  const ly2 = cy + 14 * Math.sin(rad + Math.PI / 2)
                  const lx4 = cx - 14 * Math.cos(rad + Math.PI / 2)
                  const ly4 = cy - 14 * Math.sin(rad + Math.PI / 2)
                  return (
                    <polygon key={deg}
                      points={`${lx1},${ly1} ${lx2},${ly2} ${px},${py} ${lx4},${ly4}`}
                      stroke="#E87722" strokeWidth="1" fill="none" strokeOpacity="0.7" />
                  )
                })}
              </g>

              {/* Anneau intérieur */}
              <g>
                <animateTransform attributeName="transform" type="rotate"
                  from="0 130 130" to="360 130 130" dur="24s" repeatCount="indefinite" />
                <circle cx="130" cy="130" r="58" stroke="#1655C0" strokeWidth="1" fill="none" strokeOpacity="0.4" />
                {[0, 60, 120, 180, 240, 300].map(deg => {
                  const rad = deg * Math.PI / 180
                  const x = 130 + 58 * Math.cos(rad), y = 130 + 58 * Math.sin(rad)
                  return <circle key={deg} cx={x} cy={y} r="5"
                    fill="none" stroke="#1655C0" strokeWidth="1.5" strokeOpacity="0.6" />
                })}
              </g>

              {/* Cœur */}
              <g>
                <animateTransform attributeName="transform" type="rotate"
                  from="360 130 130" to="0 130 130" dur="16s" repeatCount="indefinite" />
                <circle cx="130" cy="130" r="28" fill="rgba(22,85,192,0.06)" stroke="#1655C0" strokeWidth="1" strokeOpacity="0.5" />
                <polygon points="130,108 152,130 130,152 108,130"
                  stroke="#E87722" strokeWidth="1.5" fill="rgba(232,119,34,0.12)" />
                <line x1="130" y1="112" x2="130" y2="148" stroke="#E87722" strokeWidth="0.8" strokeOpacity="0.6" />
                <line x1="112" y1="130" x2="148" y2="130" stroke="#E87722" strokeWidth="0.8" strokeOpacity="0.6" />
              </g>

              <circle cx="130" cy="130" r="5" fill="#E87722" />
              <circle cx="130" cy="130" r="3" fill="#fff" />
            </svg>

            <div style={{
              textAlign: 'center',
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
              fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'rgba(13,27,46,0.35)', lineHeight: 1.9
            }}>
              Motif Sawa — Losange &amp; Entrelacs<br />
              Continuité · Transmission · Mémoire
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  )
}

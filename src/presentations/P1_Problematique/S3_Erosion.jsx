import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'
import IconArchive from '../../components/svg/IconArchive.jsx'
import IconGlobe from '../../components/svg/IconGlobe.jsx'
import IconPeople from '../../components/svg/IconPeople.jsx'

const BLOCKS = [
  {
    Icon: IconArchive,
    title: 'LA MÉMOIRE ORALE',
    text: 'Chaque ancien qui part emporte avec lui une bibliothèque entière de récits, de rites et de noms — jamais transcrits.',
    metric: '10+ pays',
    metricLabel: 'Diaspora Sawa éparpillée'
  },
  {
    Icon: IconGlobe,
    title: 'L\'ABSENCE DE CANAL',
    text: 'Pas de plateforme officielle. Pas de communiqué authentifié. Tout circule sur des canaux non maîtrisés.',
    metric: '0',
    metricLabel: 'Canal structuré aujourd\'hui'
  },
  {
    Icon: IconPeople,
    title: 'LE RÉCIT NON VALIDÉ',
    text: 'Le web parle du Ngondo. Mais c\'est rarement le Ngondo qui parle. La parole institutionnelle est absente du numérique.',
    metric: 'Non validé',
    metricLabel: 'Contenu dominant sur le web'
  }
]

export default function S3_Erosion() {
  return (
    <SlideLayout bg="dark" showLogo logoOpacity={0.25}>
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw', display: 'flex', flexDirection: 'column' }}>
        <div className="eyebrow fade-up">ÉROSION SILENCIEUSE</div>
        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(1.8rem, 3vw, 3rem)', color: '#fff', marginTop: 16,
          maxWidth: '70%', lineHeight: 1.15, animationDelay: '0.2s'
        }}>
          Chaque ancien qui part emporte une bibliothèque.<br />
          Chaque jeune qui grandit sans racines perd <span style={{ color: '#E87722' }}>une boussole.</span>
        </h2>

        <div style={{
          display: 'grid', gridTemplateColumns: '40% 28% 32%', gap: 0,
          marginTop: 'auto', paddingBottom: 56, position: 'relative'
        }}>
          {/* Timeline verticale orange */}
          <svg style={{
            position: 'absolute', left: -24, top: 0, bottom: 0, width: 4, height: '100%'
          }} preserveAspectRatio="none" viewBox="0 0 4 400" aria-hidden="true">
            <line x1="2" y1="0" x2="2" y2="400" stroke="#E87722" strokeWidth="2"
              strokeDasharray="400" strokeDashoffset="400">
              <animate attributeName="stroke-dashoffset" from="400" to="0"
                dur="2.4s" begin="0.5s" fill="freeze" />
            </line>
          </svg>

          {BLOCKS.map((b, i) => (
            <div key={i} className="fade-up" style={{
              animationDelay: `${0.6 + i * 0.3}s`,
              borderRight: i < BLOCKS.length - 1 ? '1px solid rgba(255,255,255,0.07)' : 'none',
              paddingRight: i < BLOCKS.length - 1 ? 28 : 0,
              paddingLeft: i > 0 ? 28 : 0
            }}>
              <b.Icon size={48} />
              <h3 className="oswald" style={{
                color: '#fff', marginTop: 16, fontSize: '1rem', letterSpacing: '0.08em'
              }}>
                {b.title}
              </h3>
              <p style={{
                color: 'rgba(255,255,255,0.6)', marginTop: 10,
                fontSize: '0.9rem', lineHeight: 1.5
              }}>
                {b.text}
              </p>
              {/* Objet typographique — métrique */}
              <div style={{ marginTop: 20 }}>
                <div className="oswald" style={{
                  color: '#E87722', lineHeight: 1,
                  fontSize: i === 0 ? 'clamp(2.5rem, 3.5vw, 3.5rem)' : 'clamp(3rem, 4.5vw, 4.5rem)',
                  letterSpacing: '-0.02em'
                }}>
                  {b.metric}
                </div>
                <div style={{
                  color: 'rgba(255,255,255,0.4)', fontSize: '0.65rem', marginTop: 4,
                  textTransform: 'uppercase', letterSpacing: '0.18em',
                  fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700
                }}>
                  {b.metricLabel}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideLayout>
  )
}
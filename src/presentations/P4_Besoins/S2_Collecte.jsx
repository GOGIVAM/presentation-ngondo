import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

const ITEMS = [
  {
    num: '01',
    title: 'VILLAGES & TERRITOIRES',
    desc: '30 villages documentés au lancement — histoire, localisation, fondateurs, liens inter-villages.',
    scope: '30 fiches villages'
  },
  {
    num: '02',
    title: 'ARCHIVES AUDIO-VIDÉO',
    desc: 'Captation des cérémonies, rituels et témoignages des anciens. Transcription et indexation.',
    scope: 'Enregistrements terrain'
  },
  {
    num: '03',
    title: 'GÉNÉALOGIES & LIGNAGES',
    desc: 'Cartographie des arbres généalogiques sur 5 générations minimum par village et famille.',
    scope: 'Données structurées'
  },
  {
    num: '04',
    title: 'PATRIMOINE MATÉRIEL',
    desc: 'Inventaire photographique : objets rituels, instruments, costumes, sites sacrés, lieux de mémoire.',
    scope: 'Base photographique'
  },
  {
    num: '05',
    title: 'TRADITIONS ORALES',
    desc: 'Contes, proverbes, chants, récits historiques. Classification par village et thématique.',
    scope: 'Répertoire oral'
  },
  {
    num: '06',
    title: 'PERSONNALITÉS SAWA',
    desc: 'Figures historiques, autorités traditionnelles, personnalités contemporaines. Profils biographiques.',
    scope: 'Annuaire illustré'
  },
]

export default function S2_Collecte() {
  return (
    <SlideLayout bg="dark">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>

        {/* En-tête */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
          marginBottom: 32 }}>
          <div>
            <div className="eyebrow fade-up" style={{ color: '#E87722' }}>PHASE 01</div>
            <h2 className="oswald fade-up" style={{
              fontSize: 'clamp(2rem, 3.5vw, 3.5rem)', color: '#fff',
              marginTop: 10, lineHeight: 1.1, animationDelay: '0.2s'
            }}>
              Collecte &amp;<br /><span style={{ color: '#E87722' }}>Documentation</span>
            </h2>
          </div>
          <div className="fade-up" style={{
            animationDelay: '0.4s',
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.22)', textAlign: 'right', lineHeight: 1.9
          }}>
            Avant de construire<br />il faut collecter
          </div>
        </div>

        {/* Grille 3 colonnes */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px 20px' }}>
          {ITEMS.map((item, i) => (
            <div key={item.num} className="fade-up" style={{
              padding: '16px 18px',
              background: 'rgba(255,255,255,0.03)',
              borderTop: '2px solid rgba(232,119,34,0.35)',
              animationDelay: `${0.5 + i * 0.12}s`
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 8 }}>
                <span className="oswald" style={{
                  fontSize: '1.6rem', color: '#E87722', opacity: 0.25,
                  lineHeight: 1, flexShrink: 0
                }}>{item.num}</span>
                <span className="oswald" style={{
                  fontSize: '0.85rem', color: '#fff',
                  letterSpacing: '0.07em', lineHeight: 1.3, paddingTop: 4
                }}>{item.title}</span>
              </div>
              <p style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: '0.82rem', color: 'rgba(255,255,255,0.50)',
                lineHeight: 1.55, marginBottom: 10
              }}>{item.desc}</p>
              <div style={{
                display: 'inline-block',
                fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
                fontSize: '0.65rem', letterSpacing: '0.16em', textTransform: 'uppercase',
                color: 'rgba(232,119,34,0.6)',
                borderBottom: '1px solid rgba(232,119,34,0.22)',
                paddingBottom: 2
              }}>{item.scope}</div>
            </div>
          ))}
        </div>

        {/* Note bas */}
        <div className="fade-up" style={{
          marginTop: 18, display: 'flex', alignItems: 'center', gap: 16,
          animationDelay: '1.4s'
        }}>
          <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)' }} />
          <span style={{
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.22)', whiteSpace: 'nowrap'
          }}>
            Coordination terrain nécessaire · Ambassadeurs locaux par village
          </span>
          <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)' }} />
        </div>
      </div>
    </SlideLayout>
  )
}

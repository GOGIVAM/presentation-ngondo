import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

function IconBag() {
  return (
    <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
      <path d="M8,12 L30,12 L28,32 L10,32 Z" stroke="#E87722" strokeWidth="2" fill="none" />
      <path d="M14,12 Q14,6 19,6 Q24,6 24,12" stroke="#E87722" strokeWidth="2" fill="none" />
    </svg>
  )
}
function IconDoc() {
  return (
    <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
      <path d="M10,4 L26,4 L32,10 L32,34 L10,34 Z" stroke="#E87722" strokeWidth="2" fill="none" />
      <path d="M26,4 L26,10 L32,10" stroke="#E87722" strokeWidth="2" fill="none" />
      <line x1="14" y1="18" x2="28" y2="18" stroke="#E87722" strokeWidth="1.5" />
      <line x1="14" y1="24" x2="28" y2="24" stroke="#E87722" strokeWidth="1.5" />
    </svg>
  )
}
function IconAPI() {
  return (
    <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
      <circle cx="10" cy="19" r="4" fill="#E87722" />
      <circle cx="28" cy="10" r="4" fill="#E87722" />
      <circle cx="28" cy="28" r="4" fill="#E87722" />
      <line x1="10" y1="19" x2="28" y2="10" stroke="#E87722" strokeWidth="1.5" />
      <line x1="10" y1="19" x2="28" y2="28" stroke="#E87722" strokeWidth="1.5" />
    </svg>
  )
}
function IconTicket() {
  return (
    <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
      <path d="M4,12 L34,12 L34,18 Q31,18 31,21 Q31,24 34,24 L34,30 L4,30 L4,24 Q7,24 7,21 Q7,18 4,18 Z"
        stroke="#E87722" strokeWidth="2" fill="none" />
      <line x1="19" y1="14" x2="19" y2="28" stroke="#E87722" strokeWidth="1.5" strokeDasharray="2 2" />
    </svg>
  )
}
function IconHands() {
  return (
    <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
      <path d="M6,22 Q10,16 14,22 L14,30 L6,30 Z" stroke="#E87722" strokeWidth="2" fill="none" />
      <path d="M24,22 Q28,16 32,22 L32,30 L24,30 Z" stroke="#E87722" strokeWidth="2" fill="none" />
      <path d="M14,18 Q19,12 24,18" stroke="#E87722" strokeWidth="2" fill="none" />
      <circle cx="19" cy="10" r="3" fill="#E87722" opacity="0.7" />
    </svg>
  )
}
function IconFilter() {
  return (
    <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
      <path d="M6,8 L32,8 L22,20 L22,32 L16,28 L16,20 Z" stroke="#E87722" strokeWidth="2" fill="none" />
    </svg>
  )
}

const CARDS = [
  { Icon: IconBag,    title: 'BOUTIQUE OFFICIELLE',  text: 'Vêtements, accessoires, ouvrages — produits estampillés Ngondo.', proj: '~500 000 Fr/an' },
  { Icon: IconDoc,    title: 'LICENCES CULTURELLES', text: 'Utilisation autorisée d\'éléments du patrimoine par des tiers.',  proj: '~300 000 Fr/an'  },
  { Icon: IconAPI,    title: 'API CULTURELLE',        text: 'Accès payant aux données encyclopédiques pour chercheurs.',        proj: '~250 000 Fr/an'  },
  { Icon: IconTicket, title: 'BILLETTERIE',           text: 'Événements officiels, festival annuel, conférences.',             proj: '~500 000 Fr/an' },
  { Icon: IconHands,  title: 'ADOPTION DE VILLAGES',  text: 'Mécénat culturel — financement de la documentation locale.',      proj: '~400 000 Fr/an' },
  { Icon: IconFilter, title: 'PUBLICITÉ MAÎTRISÉE',   text: 'Annonceurs sélectionnés, charte stricte, zéro intrusion.',        proj: '~300 000 Fr/an'  }
]

export default function S9_Economie() {
  return (
    <SlideLayout bg="white">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>
        <div className="eyebrow fade-up">MODÈLE ÉCONOMIQUE</div>
        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(1.6rem, 2.6vw, 2.6rem)', color: '#0d1b2e', marginTop: 16,
          lineHeight: 1.15, maxWidth: '80%', animationDelay: '0.2s'
        }}>
          <span style={{ color: '#E87722' }}>6 sources</span> de revenus.
          <span style={{ color: '#1655C0' }}> 0 compromis</span> sur le sacré.
        </h2>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18, marginTop: 32
        }}>
          {CARDS.map((c, i) => (
            <div key={c.title} className="fade-up" style={{
              padding: 20, background: '#F5F7FA', borderTop: '3px solid #E87722',
              animationDelay: `${0.4 + i * 0.1}s`
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <c.Icon />
                <span className="oswald" style={{
                  color: '#E87722', fontSize: '0.85rem', letterSpacing: '0.04em'
                }}>{c.proj}</span>
              </div>
              <div className="oswald" style={{ color: '#0d1b2e', fontSize: '0.95rem',
                marginTop: 12, letterSpacing: '0.08em' }}>
                {c.title}
              </div>
              <p style={{ color: 'rgba(13,27,46,0.7)', fontSize: '0.9rem', marginTop: 6, lineHeight: 1.4 }}>
                {c.text}
              </p>
            </div>
          ))}
        </div>

        <div className="fade-up" style={{
          marginTop: 24, padding: '14px 22px', background: '#E87722',
          color: '#fff', animationDelay: '1.2s', display: 'flex', alignItems: 'center', gap: 14
        }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="8" stroke="#fff" strokeWidth="1.5" />
            <path d="M7,10 L9,12 L13,7" stroke="#fff" strokeWidth="1.8" fill="none" />
          </svg>
          <span className="oswald" style={{ fontSize: '0.95rem', letterSpacing: '0.08em' }}>
            PUBLICITÉ MAÎTRISÉE : ANNONCEURS VALIDÉS — JAMAIS DE BANNIÈRES SUR LE CONTENU SACRÉ
          </span>
        </div>
      </div>
    </SlideLayout>
  )
}
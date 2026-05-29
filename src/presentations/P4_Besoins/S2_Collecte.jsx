import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

const MATERIEL = [
  { num: '01', title: 'CAPTATION AUDIO-VIDÉO', items: [
    'Caméra 4K (×2 minimum) — Sony FX3 ou équivalent',
    'Microphone directionnel + perche boom',
    'Enregistreur audio terrain (Zoom H5/H6)',
    'Trépied stable + stabilisateur de caméra',
    'Éclairage portable (panneau LED bi-color)',
    'Cartes mémoire haute vitesse + disques SSD externes',
    'Batterie longue durée + groupe électrogène si zone isolée',
  ]},
  { num: '02', title: 'PHOTOGRAPHIE PATRIMOINE', items: [
    'Appareil photo reflex/hybride (×1 par équipe terrain)',
    'Objectif macro pour objets rituels et détails',
    'Flash externe + diffuseur',
    "Fond neutre portable pour photos d'inventaire",
    'Boîtier étanche pour zones humides (bord Wouri)',
  ]},
  { num: '03', title: 'TERRAIN & LOGISTIQUE', items: [
    'Tablettes pour saisie terrain (×30 ambassadeurs)',
    'Logiciel de collecte offline (KoboToolbox ou ODK)',
    'GPS pour géolocalisation des sites sacrés et villages',
    'Disques durs de sauvegarde ×3 (règle 3-2-1)',
    'Véhicules de transport (30 villages)',
    'Hébergement équipes terrain',
  ]},
]

export default function S2_Collecte() {
  return (
    <SlideLayout bg="dark">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 24 }}>
          <div>
            <div className="eyebrow fade-up" style={{ color: '#E87722' }}>BESOINS — PHASE 01</div>
            <h2 className="oswald fade-up" style={{
              fontSize: 'clamp(2rem, 3.5vw, 3.5rem)', color: '#fff',
              marginTop: 10, lineHeight: 1.1, animationDelay: '0.2s'
            }}>
              Matériel &amp;<br /><span style={{ color: '#E87722' }}>Collecte terrain</span>
            </h2>
          </div>
          <div className="fade-up" style={{
            animationDelay: '0.4s', fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.22em',
            textTransform: 'uppercase', color: 'rgba(255,255,255,0.22)',
            textAlign: 'right', lineHeight: 1.9
          }}>30 villages · Audio · Vidéo<br />Photo · GPS · Logistique</div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px 20px' }}>
          {MATERIEL.map((cat, i) => (
            <div key={cat.num} className="fade-up" style={{
              borderTop: '2px solid rgba(232,119,34,0.4)',
              padding: '14px 16px',
              background: 'rgba(255,255,255,0.03)',
              animationDelay: `${0.4 + i * 0.15}s`
            }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 12 }}>
                <span className="oswald" style={{
                  fontSize: '1.4rem', color: '#E87722', opacity: 0.2, lineHeight: 1, flexShrink: 0
                }}>{cat.num}</span>
                <span className="oswald" style={{
                  fontSize: '0.82rem', color: '#fff', letterSpacing: '0.07em', lineHeight: 1.3, paddingTop: 3
                }}>{cat.title}</span>
              </div>
              {cat.items.map((item, j) => (
                <div key={j} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', marginBottom: 7 }}>
                  <div style={{ width: 4, height: 4, borderRadius: '50%', background: '#E87722',
                    opacity: 0.45, marginTop: 5, flexShrink: 0 }} />
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: '0.8rem', color: 'rgba(255,255,255,0.52)', lineHeight: 1.45 }}>{item}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="fade-up" style={{
          marginTop: 18, padding: '11px 18px',
          background: 'rgba(232,119,34,0.06)', border: '1px solid rgba(232,119,34,0.18)',
          display: 'flex', alignItems: 'center', gap: 14, animationDelay: '1.2s'
        }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#E87722', flexShrink: 0 }} />
          <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: '0.68rem', letterSpacing: '0.16em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.32)' }}>
            Logiciel KoboToolbox — collecte offline gratuit · Sauvegardes terrain chiffrées avant envoi en cloud
          </span>
        </div>
      </div>
    </SlideLayout>
  )
}

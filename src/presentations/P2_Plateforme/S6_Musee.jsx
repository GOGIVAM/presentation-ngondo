import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'
import IconMuseum from '../../components/svg/IconMuseum.jsx'
import IconGlobe from '../../components/svg/IconGlobe.jsx'
import IconMobile from '../../components/svg/IconMobile.jsx'
import imgDanse from '../../assets/images/danse.jpg'
import imgAutorite from '../../assets/images/autorite.jpg'
import imgInstrument from '../../assets/images/instrument.jpg'

const GALLERIES = [
  { title: 'LES RITES DE L\'EAU', desc: 'Du Mbock au Ngondo : la cérémonie du Wouri en 3D immersif.', img: imgDanse, pos: 'center 30%' },
  { title: 'LES SYMBOLES SAWA', desc: 'Losanges, motifs, masques et leurs significations rituelles.', img: imgAutorite, pos: 'center 20%' },
  { title: 'LES INSTRUMENTS DE MUSIQUE', desc: 'Tam-tams, balafons, xylophones — son et histoire de chaque pièce.', img: imgInstrument, pos: 'center 50%' }
]

export default function S6_Musee() {
  return (
    <SlideLayout bg="dark">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>
        <div className="eyebrow fade-up">MUSÉE DIGITAL</div>
        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(1.8rem, 3vw, 3rem)', color: '#fff', marginTop: 16,
          lineHeight: 1.15, maxWidth: '80%', animationDelay: '0.2s'
        }}>
          Un musée accessible depuis n'importe quel navigateur.<br />
          Pas d'installation. Pas de visa.<br />
          <span style={{ color: '#E87722' }}>Juste le patrimoine Sawa.</span>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginTop: 40 }}>
          {GALLERIES.map((g, i) => (
            <div key={g.title} className="fade-up" style={{
              position: 'relative', overflow: 'hidden',
              animationDelay: `${0.4 + i * 0.15}s`, height: 220
            }}>
              {/* Photo background */}
              <img src={g.img} alt={g.title}
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%',
                  objectFit: 'cover', objectPosition: g.pos }} />
              {/* Dark overlay gradient */}
              <div style={{ position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(7,18,40,0.95) 0%, rgba(7,18,40,0.55) 60%, rgba(7,18,40,0.3) 100%)' }} />
              {/* Orange left border */}
              <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: '#E87722' }} />

              <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column',
                height: '100%', padding: 20 }}>
                <div style={{ flex: 1 }}>
                  <div className="oswald" style={{ color: '#E87722', fontSize: '0.85rem', letterSpacing: '0.12em' }}>
                    GALERIE {String(i + 1).padStart(2, '0')}
                  </div>
                  <h3 className="oswald" style={{ color: '#fff', fontSize: '1.4rem', marginTop: 10, lineHeight: 1.15 }}>
                    {g.title}
                  </h3>
                  <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.95rem', marginTop: 10, lineHeight: 1.4 }}>
                    {g.desc}
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12,
                  color: '#E87722', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Explorer
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2,7 L11,7 M8,3 L12,7 L8,11" stroke="#E87722" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 3 mécaniques bas */}
        <div className="fade-up" style={{
          marginTop: 32, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32,
          animationDelay: '1.2s'
        }}>
          {[
            { Icon: IconMuseum, label: 'NAVIGATION 3D', text: 'Vue libre dans chaque galerie' },
            { Icon: IconGlobe, label: 'ACCÈS MONDIAL', text: 'Aucun visa, aucune installation' },
            { Icon: IconMobile, label: 'MULTI-SUPPORT', text: 'Desktop, tablette, mobile' }
          ].map((m, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <m.Icon size={42} />
              <div>
                <div className="oswald" style={{ color: '#fff', fontSize: '0.95rem' }}>{m.label}</div>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>{m.text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideLayout>
  )
}
import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'
import TriangleNetwork from '../../components/svg/TriangleNetwork.jsx'
import logoNgondo from '../../assets/logo-ngondo.png'

export default function S5_Ecosysteme() {
  return (
    <SlideLayout bg="dark">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw',
        display: 'grid', gridTemplateColumns: '40% 60%', alignItems: 'center' }}>
        <div>
          <div className="eyebrow fade-up">NGONDO DIGITAL ECOSYSTEM</div>
          <h2 className="oswald fade-up" style={{
            fontSize: 'clamp(2rem, 3.4vw, 3.4rem)', color: '#fff',
            marginTop: 20, lineHeight: 1.15, animationDelay: '0.2s'
          }}>
            Trois plateformes.<br />
            Une identité.<br />
            <span style={{ color: '#E87722' }}>Un écosystème.</span>
          </h2>
          <p className="fade-up" style={{
            marginTop: 28, color: 'rgba(255,255,255,0.7)', fontSize: '1.15rem',
            maxWidth: 420, lineHeight: 1.6, animationDelay: '0.5s'
          }}>
            Une architecture numérique unique en Afrique centrale,
            pensée pour répondre à chaque besoin du Ngondo : institutionnel,
            opérationnel et mondial.
          </p>
        </div>

        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
          <TriangleNetwork />
          <div
            style={{
              position: 'absolute', top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
              background: '#FFFFFF',
              borderRadius: 8,
              padding: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <img src={logoNgondo} alt="Ngondo"
              style={{
                width: 114, opacity: 0.2, display: 'block'
              }} />
          </div>
        </div>
      </div>
    </SlideLayout>
  )
}
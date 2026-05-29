import React from 'react'
import logoNgondo from '../assets/logo-ngondo.png'

export default function SlideLayout({ children, bg = 'dark', showLogo = true, logoOpacity = 0.4 }) {
  const bgClass = bg === 'dark' ? 'slide-dark' : bg === 'light' ? 'slide-light' : 'slide-white'
  return (
    <div className={`slide ${bgClass}`}>
      {children}
      {showLogo && (
        <div
          style={{
            position: 'absolute',
            bottom: 24,
            left: 24,
            background: '#FFFFFF',
            borderRadius: 8,
            padding: 8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10
          }}
        >
          <img
            src={logoNgondo}
            alt="Ngondo"
            style={{ 
              width: 48,
              height: 'auto',
              display: 'block',
              opacity: logoOpacity
            }}
          />
        </div>
      )}
    </div>
  )
}
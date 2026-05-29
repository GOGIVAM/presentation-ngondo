import React from 'react'

export default function SlideCounter({ current, total }) {
  return (
    <div style={{
      position: 'fixed', bottom: 24, right: 24,
      fontFamily: 'Barlow Condensed', fontWeight: 700,
      color: 'rgba(255,255,255,0.55)', letterSpacing: '0.1em',
      fontSize: '0.9rem', zIndex: 50
    }}>
      {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
    </div>
  )
}
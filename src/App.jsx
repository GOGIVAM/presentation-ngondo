import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react'
import NavBar from './components/NavBar.jsx'
import P1 from './presentations/P1_Problematique/index.jsx'

const P2 = lazy(() => import('./presentations/P2_Plateforme/index.jsx'))
const P3 = lazy(() => import('./presentations/P3_Diaspora/index.jsx'))
const P4 = lazy(() => import('./presentations/P4_Besoins/index.jsx'))

function SlideSpinner() {
  return (
    <div style={{
      width: '100%', height: '100%', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      background: 'var(--blue-deep)'
    }}>
      <svg width="48" height="48" viewBox="0 0 48 48" aria-label="Chargement..." role="status">
        <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(232,119,34,0.2)" strokeWidth="3" />
        <circle cx="24" cy="24" r="20" fill="none" stroke="#E87722" strokeWidth="3"
          strokeDasharray="30 96" strokeLinecap="round">
          <animateTransform attributeName="transform" type="rotate"
            from="0 24 24" to="360 24 24" dur="0.9s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  )
}

const PRESENTATIONS = {
  P1: { component: P1, total: 8,  label: 'P1 — POURQUOI'    },
  P2: { component: P2, total: 10, label: 'P2 — NGONDO.CM'   },
  P3: { component: P3, total: 12, label: 'P3 — DIASPORA'    },
  P4: { component: P4, total: 4,  label: 'P4 — BESOINS'     },
}
const ORDER = ['P1', 'P2', 'P3', 'P4']

export default function App() {
  const [currentP, setCurrentP] = useState('P1')
  const [slideIndex, setSlideIndex] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const total = PRESENTATIONS[currentP].total
  const Component = PRESENTATIONS[currentP].component

  const goNext = useCallback(() => {
    if (slideIndex < total - 1) setSlideIndex(slideIndex + 1)
    else {
      const idx = ORDER.indexOf(currentP)
      if (idx < ORDER.length - 1) { setCurrentP(ORDER[idx + 1]); setSlideIndex(0) }
    }
  }, [slideIndex, total, currentP])

  const goPrev = useCallback(() => {
    if (slideIndex > 0) setSlideIndex(slideIndex - 1)
    else {
      const idx = ORDER.indexOf(currentP)
      if (idx > 0) {
        setCurrentP(ORDER[idx - 1])
        setSlideIndex(PRESENTATIONS[ORDER[idx - 1]].total - 1)
      }
    }
  }, [slideIndex, currentP])

  const switchPresentation = (key) => {
    setCurrentP(key)
    setSlideIndex(0)
  }

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); goNext() }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); goPrev() }
      else if (e.key === 'f' || e.key === 'F') toggleFullscreen()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [goNext, goPrev])

  return (
    <div className="app-root">
      {/* Overlay responsive — visible < 1024px */}
      <div className="screen-warning" role="alert" aria-live="polite">
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect x="4" y="12" width="56" height="40" rx="4" stroke="#E87722" strokeWidth="2" />
          <rect x="20" y="52" width="24" height="4" stroke="#E87722" strokeWidth="2" />
          <line x1="32" y1="26" x2="32" y2="38" stroke="#E87722" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="32" cy="44" r="2" fill="#E87722" />
        </svg>
        <div className="oswald" style={{ fontSize: '1.4rem', letterSpacing: '0.08em' }}>
          PRÉSENTATION OPTIMISÉE GRAND ÉCRAN
        </div>
        <p className="barlow" style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.7)', maxWidth: 380, lineHeight: 1.5 }}>
          Cette présentation est conçue pour un écran de 1280px ou plus.<br />
          Utilisez un ordinateur ou faites pivoter votre tablette en mode paysage.
        </p>
        <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem', letterSpacing: '0.1em',
          fontFamily: '"Barlow Condensed", sans-serif', textTransform: 'uppercase' }}>
          NGONDO DIGITAL — ngondo.cm
        </div>
      </div>

      <a href="#slide-main" className="skip-link">Aller au contenu principal</a>
      <NavBar
        current={currentP}
        onSwitch={switchPresentation}
        onFullscreen={toggleFullscreen}
        isFullscreen={isFullscreen}
      />
      <div
        className="slide-container"
        id="slide-main"
        role="region"
        aria-label={`${PRESENTATIONS[currentP].label} — slide ${slideIndex + 1} sur ${total}`}
        key={`${currentP}-${slideIndex}`}
      >
        <Suspense fallback={<SlideSpinner />}>
          <Component slideIndex={slideIndex} />
        </Suspense>
      </div>
      {/* Navigation — pill discret en bas à droite */}
      <div
        role="group"
        aria-label="Navigation entre les slides"
        style={{
          position: 'fixed', bottom: 20, right: 24,
          display: 'flex', alignItems: 'center', gap: 4,
          background: 'rgba(7,18,40,0.82)', backdropFilter: 'blur(12px)',
          padding: '7px 16px',
          border: '1px solid rgba(255,255,255,0.10)',
          borderRadius: 999,
          zIndex: 50
        }}
      >
        <button
          onClick={goPrev}
          disabled={currentP === 'P1' && slideIndex === 0}
          aria-label={slideIndex > 0 ? 'Slide précédente' : 'Présentation précédente'}
          style={{
            color: (currentP === 'P1' && slideIndex === 0)
              ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.65)',
            display: 'flex', alignItems: 'center',
            padding: '4px 10px',
            cursor: (currentP === 'P1' && slideIndex === 0) ? 'not-allowed' : 'pointer',
            transition: 'color 0.18s'
          }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M9 2L4 7L9 12" stroke="currentColor" strokeWidth="1.6"
              strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="oswald" style={{
          color: '#fff', fontSize: '0.82rem', letterSpacing: '0.14em',
          minWidth: 56, textAlign: 'center', userSelect: 'none', lineHeight: 1
        }}>
          <span style={{ color: '#E87722' }}>{String(slideIndex + 1).padStart(2, '0')}</span>
          <span style={{ color: 'rgba(255,255,255,0.28)', margin: '0 4px' }}>/</span>
          <span style={{ color: 'rgba(255,255,255,0.55)' }}>{String(total).padStart(2, '0')}</span>
        </div>

        <button
          onClick={goNext}
          disabled={currentP === 'P4' && slideIndex === total - 1}
          aria-label={slideIndex < total - 1 ? 'Slide suivante' : 'Présentation suivante'}
          style={{
            color: (currentP === 'P4' && slideIndex === total - 1)
              ? 'rgba(255,255,255,0.22)' : '#E87722',
            display: 'flex', alignItems: 'center',
            padding: '4px 10px',
            cursor: (currentP === 'P3' && slideIndex === total - 1) ? 'not-allowed' : 'pointer',
            transition: 'color 0.18s'
          }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M5 2L10 7L5 12" stroke="currentColor" strokeWidth="1.6"
              strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  )
}
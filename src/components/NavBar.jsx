import React from 'react'
import logoNgondo from '../assets/logo-ngondo.png'

const TABS = [
  { key: 'P1', label: 'P1 — POURQUOI'   },
  { key: 'P2', label: 'P2 — NGONDO.CM'  },
  { key: 'P3', label: 'P3 — DIASPORA'   },
  { key: 'P4', label: 'P4 — BESOINS'    },
]

export default function NavBar({ current, onSwitch, onFullscreen, isFullscreen }) {
  return (
    <nav
      role="navigation"
      aria-label="Sélection de présentation"
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, height: 64,
        background: 'rgba(7, 18, 40, 0.95)', backdropFilter: 'blur(8px)',
        display: 'flex', alignItems: 'center', padding: '0 24px',
        borderBottom: '1px solid rgba(255,255,255,0.08)', zIndex: 100
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 6,
            padding: 6,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <img 
            src={logoNgondo} 
            alt="Logo Ngondo" 
            style={{ 
              height: 28, 
              width: 'auto'
            }} 
          />
        </div>
        <span className="oswald" style={{ color: '#fff', fontSize: '1rem', letterSpacing: '0.08em' }}>
          NGONDO DIGITAL
        </span>
      </div>
      <div role="tablist" aria-label="Présentations" style={{ display: 'flex', gap: 4, marginLeft: 'auto' }}>
        {TABS.map(tab => (
          <button
            key={tab.key}
            role="tab"
            aria-selected={current === tab.key}
            aria-current={current === tab.key ? 'true' : undefined}
            onClick={() => onSwitch(tab.key)}
            style={{
              padding: '8px 18px',
              color: current === tab.key ? '#E87722' : 'rgba(255,255,255,0.65)',
              fontSize: '0.8rem',
              borderBottom: current === tab.key ? '2px solid #E87722' : '2px solid transparent',
              transition: 'all 0.2s'
            }}
          >
            {tab.label}
          </button>
        ))}
        <button
          onClick={onFullscreen}
          aria-pressed={isFullscreen}
          aria-label={isFullscreen ? 'Quitter le plein écran' : 'Passer en plein écran'}
          style={{
            marginLeft: 16, color: 'rgba(255,255,255,0.65)',
            display: 'flex', alignItems: 'center', padding: '6px'
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {isFullscreen ? (
              <>
                <path d="M8 3v4H4M16 3v4h4M8 21v-4H4M16 21v-4h4" />
              </>
            ) : (
              <>
                <path d="M3 8V3h5M21 8V3h-5M3 16v5h5M21 16v5h-5" />
              </>
            )}
          </svg>
        </button>
      </div>
    </nav>
  )
}
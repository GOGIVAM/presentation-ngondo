import React from 'react'

/**
 * Motif géométrique Sawa — losanges entrelacés inspirés des textiles Sawa.
 * Deux modes :
 *   mode="pattern" — rend un <svg> avec <defs><pattern> réutilisable (id="sawaPattern")
 *   mode="tile"    — rend une tuile SVG directe visible (pour aperçu ou usage inline)
 *
 * Usage arrière-plan :
 *   <SawaPattern mode="pattern" />
 *   <rect width="100%" height="100%" fill="url(#sawaPattern)" opacity={0.06} />
 */
export default function SawaPattern({ mode = 'pattern', tileSize = 40, color = '#fff' }) {
  const tile = (
    <g stroke={color} strokeWidth="0.8" fill="none">
      {/* Losange principal */}
      <polygon points="20,2 38,20 20,38 2,20" />
      {/* Losange intérieur */}
      <polygon points="20,8 32,20 20,32 8,20" />
      {/* Croisillons de remplissage */}
      <line x1="20" y1="2"  x2="20" y2="38" />
      <line x1="2"  y1="20" x2="38" y2="20" />
      {/* Diagonales secondaires */}
      <line x1="8"  y1="8"  x2="32" y2="32" strokeOpacity="0.5" />
      <line x1="32" y1="8"  x2="8"  y2="32" strokeOpacity="0.5" />
      {/* Points d'angle */}
      <circle cx="20" cy="2"  r="1.5" fill={color} stroke="none" />
      <circle cx="38" cy="20" r="1.5" fill={color} stroke="none" />
      <circle cx="20" cy="38" r="1.5" fill={color} stroke="none" />
      <circle cx="2"  cy="20" r="1.5" fill={color} stroke="none" />
      {/* Points de coin pour le raccord de la tuile */}
      <circle cx="0"  cy="0"  r="1" fill={color} stroke="none" />
      <circle cx="40" cy="0"  r="1" fill={color} stroke="none" />
      <circle cx="0"  cy="40" r="1" fill={color} stroke="none" />
      <circle cx="40" cy="40" r="1" fill={color} stroke="none" />
    </g>
  )

  if (mode === 'pattern') {
    return (
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <pattern
            id="sawaPattern"
            x="0" y="0"
            width={tileSize}
            height={tileSize}
            patternUnits="userSpaceOnUse"
          >
            <svg width={tileSize} height={tileSize} viewBox="0 0 40 40">
              {tile}
            </svg>
          </pattern>
        </defs>
      </svg>
    )
  }

  // mode="tile" — aperçu direct
  return (
    <svg
      width={tileSize * 3}
      height={tileSize * 3}
      viewBox="0 0 120 120"
      aria-hidden="true"
      style={{ display: 'block' }}
    >
      {[0, 40, 80].map(row =>
        [0, 40, 80].map(col => (
          <g key={`${row}-${col}`} transform={`translate(${col}, ${row})`}>
            <svg width="40" height="40" viewBox="0 0 40 40">{tile}</svg>
          </g>
        ))
      )}
    </svg>
  )
}

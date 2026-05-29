import React, { useMemo } from 'react'
import { geoNaturalEarth1, geoPath, geoGraticule } from 'd3-geo'
import { feature } from 'topojson-client'
import topoData from 'world-atlas/countries-110m.json'

const W = 1000, H = 500

// Real geographic coordinates
const CITIES = [
  { name: 'Douala',     lon:  9.77, lat:  4.05,  base: true },
  { name: 'Paris',      lon:  2.35, lat: 48.86,  labelDy: -12 },
  { name: 'Bruxelles',  lon:  4.35, lat: 50.85,  labelDx: 14, labelDy: -10 },
  { name: 'Londres',    lon: -0.12, lat: 51.51,  labelDx: -14, labelDy: -12 },
  { name: 'Montréal',   lon: -73.6, lat: 45.5,   labelDx: -8,  labelDy: -14 },
  { name: 'New York',   lon: -74.0, lat: 40.71,  labelDx: 12,  labelDy: -12 },
  { name: 'Washington', lon: -77.0, lat: 38.9,   labelDx: -14, labelDy: 18  },
  { name: 'Berlin',     lon: 13.4,  lat: 52.5,   labelDx: 12,  labelDy: -12 },
  { name: 'Genève',     lon:  6.15, lat: 46.2,   labelDx: 14,  labelDy: 0   },
  { name: 'Dubaï',      lon: 55.3,  lat: 25.2,   labelDx: 12,  labelDy: -12 },
]

function getBezierControl(x1, y1, x2, y2) {
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy)
  return { cx: mx, cy: my - len * 0.3 }
}

export default function WorldMap({ wireframeOpacity = 0.15, showLabels = true }) {
  const { landPath, graticulePath, origin, diasporaCities } = useMemo(() => {
    const countries = feature(topoData, topoData.objects.countries)

    const proj = geoNaturalEarth1()
      .fitExtent([[0, 0], [W, H]], { type: 'Sphere' })

    const path = geoPath(proj)
    const graticule = geoGraticule().step([30, 30])

    const projected = CITIES.map(c => ({
      ...c,
      xy: proj([c.lon, c.lat])
    }))

    return {
      landPath:      path(countries),
      graticulePath: path(graticule()),
      origin:        projected.find(c => c.base),
      diasporaCities: projected.filter(c => !c.base)
    }
  }, [])

  return (
    <svg viewBox={`0 0 ${W} ${H}`}
      aria-label="Carte mondiale de la diaspora Sawa"
      style={{ width: '100%', height: '100%', maxHeight: '70vh' }}>
      <defs>
        <filter id="cityGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="glow" />
          <feMerge><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <radialGradient id="doualaGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#1655C0" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#1655C0" stopOpacity="0"   />
        </radialGradient>
      </defs>

      {/* Graticule — subtle grid */}
      <path d={graticulePath} fill="none"
        stroke="rgba(22,85,192,0.10)" strokeWidth="0.5"
        opacity={wireframeOpacity * 2} />

      {/* Real country shapes */}
      <path d={landPath}
        fill="rgba(22,85,192,0.09)"
        stroke="rgba(255,255,255,0.18)" strokeWidth="0.6"
        opacity={wireframeOpacity * 5} />

      {/* Arcs bézier depuis Douala */}
      {origin && diasporaCities.map((city, i) => {
        if (!city.xy || !origin.xy) return null
        const { cx, cy } = getBezierControl(origin.xy[0], origin.xy[1], city.xy[0], city.xy[1])
        const d = `M${origin.xy[0]},${origin.xy[1]} Q${cx},${cy} ${city.xy[0]},${city.xy[1]}`
        return (
          <path key={city.name} d={d}
            stroke="#E87722" strokeWidth="1.2" fill="none"
            strokeDasharray="600" strokeDashoffset="600" opacity="0.65">
            <animate attributeName="stroke-dashoffset" from="600" to="0"
              dur="1.8s" begin={`${0.3 + i * 0.18}s`} fill="freeze" />
          </path>
        )
      })}

      {/* Nœud central Douala */}
      {origin?.xy && (
        <g filter="url(#cityGlow)">
          <circle cx={origin.xy[0]} cy={origin.xy[1]} r="28" fill="url(#doualaGlow)" />
          <circle cx={origin.xy[0]} cy={origin.xy[1]} r="14" fill="#1655C0" stroke="#fff" strokeWidth="2">
            <animate attributeName="r" values="14;18;14" dur="2.5s" repeatCount="indefinite" />
          </circle>
          <circle cx={origin.xy[0]} cy={origin.xy[1]} r="6" fill="#fff" />
          {showLabels && (
            <text x={origin.xy[0]} y={origin.xy[1] + 32}
              textAnchor="middle" fill="#1655C0"
              fontFamily="Oswald" fontSize="12" fontWeight="700" letterSpacing="1">
              DOUALA
            </text>
          )}
        </g>
      )}

      {/* Villes diaspora */}
      {diasporaCities.map((city, i) => city.xy && (
        <g key={city.name} opacity="0">
          <animate attributeName="opacity" from="0" to="1"
            begin={`${1.4 + i * 0.18}s`} dur="0.5s" fill="freeze" />
          <circle cx={city.xy[0]} cy={city.xy[1]} r="7" fill="#E87722" filter="url(#cityGlow)">
            <animate attributeName="r" values="7;10;7" dur="2.4s"
              begin={`${i * 0.35}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="1;0.55;1" dur="2.4s"
              begin={`${i * 0.35}s`} repeatCount="indefinite" />
          </circle>
          <circle cx={city.xy[0]} cy={city.xy[1]} r="3" fill="#fff" />
          {showLabels && (
            <text
              x={city.xy[0] + (city.labelDx || 0)}
              y={city.xy[1] + (city.labelDy || -12)}
              textAnchor="middle" fill="#fff"
              fontFamily="Barlow Condensed" fontSize="9"
              letterSpacing="1" fontWeight="600">
              {city.name.toUpperCase()}
            </text>
          )}
        </g>
      ))}
    </svg>
  )
}

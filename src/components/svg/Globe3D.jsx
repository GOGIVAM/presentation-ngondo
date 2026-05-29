import React, { useMemo } from 'react'
import { geoOrthographic, geoPath, geoGraticule } from 'd3-geo'
import { feature } from 'topojson-client'
import topoData from 'world-atlas/countries-110m.json'

const W = 400, H = 400

// Real geographic coordinates — projected with geoOrthographic
const CITIES = [
  { id: 'douala',    lon:  9.77, lat:  4.05,  label: 'DOUALA',    homeland: true,  delay: '0.2s' },
  { id: 'paris',     lon:  2.35, lat: 48.86,  label: 'PARIS',     homeland: false, delay: '1.2s', labelDy: -14 },
  { id: 'bruxelles', lon:  4.35, lat: 50.85,  label: 'BRUXELLES', homeland: false, delay: '1.5s', labelDy: -13, labelDx: 10 },
  { id: 'newyork',   lon: -74.0, lat: 40.71,  label: 'NEW YORK',  homeland: false, delay: '1.8s', labelDy: -13 },
  { id: 'montreal',  lon: -73.6, lat: 45.5,   label: 'MONTRÉAL',  homeland: false, delay: '2.1s', labelDy: -13, labelDx: -4 },
]

export default function Globe3D({ size = 400, showLabels = true }) {
  const { landPath, graticulePath, cities } = useMemo(() => {
    const countries = feature(topoData, topoData.objects.countries)

    const proj = geoOrthographic()
      .rotate([20, -15])   // center Atlantic: lon 20°W, lat 15°N → Africa + Europe + Americas visible
      .scale(185)
      .translate([W / 2, H / 2])
      .clipAngle(90)

    const path = geoPath(proj)
    const graticule = geoGraticule().step([30, 30])

    return {
      landPath:      path(countries),
      graticulePath: path(graticule()),
      cities: CITIES.map(c => ({ ...c, xy: proj([c.lon, c.lat]) }))
    }
  }, [])

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={size} height={size}
      aria-label="Globe terrestre — présence mondiale de la diaspora Sawa"
      style={{ overflow: 'visible' }}>
      <defs>
        <radialGradient id="g3d-sphere" cx="38%" cy="32%" r="68%">
          <stop offset="0%"   stopColor="#1e4a8a" />
          <stop offset="45%"  stopColor="#0d2a5e" />
          <stop offset="85%"  stopColor="#071228" />
          <stop offset="100%" stopColor="#030b18" />
        </radialGradient>
        <radialGradient id="g3d-atmos" cx="50%" cy="50%" r="50%">
          <stop offset="82%"  stopColor="rgba(22,85,192,0)"    />
          <stop offset="100%" stopColor="rgba(22,85,192,0.18)" />
        </radialGradient>
        <radialGradient id="g3d-douala" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#E87722" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#E87722" stopOpacity="0"   />
        </radialGradient>
        <filter id="f3d-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <clipPath id="c3d-sphere"><circle cx={W / 2} cy={H / 2} r="184" /></clipPath>
        <linearGradient id="g3d-scan" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="rgba(255,255,255,0)"     />
          <stop offset="50%"  stopColor="rgba(255,255,255,0.035)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)"     />
          <animateTransform attributeName="gradientTransform" type="translate"
            from="-1 0" to="2 0" dur="6s" repeatCount="indefinite" />
        </linearGradient>
      </defs>

      {/* Sphere body */}
      <circle cx={W / 2} cy={H / 2} r="185" fill="url(#g3d-sphere)" />

      {/* Real countries + graticule, clipped to sphere */}
      <g clipPath="url(#c3d-sphere)">
        <path d={graticulePath} fill="none"
          stroke="rgba(80,135,240,0.20)" strokeWidth="0.7" />
        <path d={landPath}
          fill="#1655C0" fillOpacity="0.30"
          stroke="rgba(100,155,255,0.28)" strokeWidth="0.6" />
        {/* Scan shimmer */}
        <rect x="0" y="0" width={W} height={H} fill="url(#g3d-scan)" />
      </g>

      {/* Sphere outline */}
      <circle cx={W / 2} cy={H / 2} r="185"
        fill="none" stroke="rgba(100,155,220,0.25)" strokeWidth="1.5" />
      {/* Atmosphere halo */}
      <circle cx={W / 2} cy={H / 2} r="193" fill="url(#g3d-atmos)" />

      {/* City dots — only rendered if on visible hemisphere (xy !== null) */}
      {cities.map((c) => c.xy && (
        <g key={c.id} filter="url(#f3d-glow)" opacity="0">
          <animate attributeName="opacity" from="0" to="1"
            begin={c.delay} dur="0.7s" fill="freeze" />

          {c.homeland && (
            <>
              <circle cx={c.xy[0]} cy={c.xy[1]} r="32" fill="url(#g3d-douala)" />
              <circle cx={c.xy[0]} cy={c.xy[1]} r="20" fill="#E87722" opacity="0.15">
                <animate attributeName="r" values="20;30;20" dur="3s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.15;0.05;0.15" dur="3s" repeatCount="indefinite" />
              </circle>
            </>
          )}

          {/* Outer ring */}
          <circle cx={c.xy[0]} cy={c.xy[1]} r={c.homeland ? 20 : 16}
            fill={c.homeland ? '#E87722' : '#1655C0'} opacity="0.12" />
          {/* Core dot */}
          <circle cx={c.xy[0]} cy={c.xy[1]} r={c.homeland ? 12 : 8}
            fill={c.homeland ? '#E87722' : '#1655C0'} opacity={c.homeland ? 1 : 0.9}>
            {c.homeland && (
              <animate attributeName="r" values="12;16;12" dur="2.5s" repeatCount="indefinite" />
            )}
          </circle>
          {/* White center */}
          <circle cx={c.xy[0]} cy={c.xy[1]} r={c.homeland ? 5 : 3} fill="#fff" />

          {showLabels && (
            <text
              x={c.xy[0] + (c.labelDx || 0)}
              y={c.xy[1] + (c.labelDy || (c.homeland ? 24 : -13))}
              textAnchor="middle"
              fill={c.homeland ? '#E87722' : 'rgba(255,255,255,0.85)'}
              fontFamily="Oswald" fontSize={c.homeland ? 10 : 8}
              fontWeight="700" letterSpacing="0.8">
              {c.label}
            </text>
          )}
        </g>
      ))}
    </svg>
  )
}

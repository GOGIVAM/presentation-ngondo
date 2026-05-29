import React, { useMemo } from 'react'
import { geoMercator, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import topoData from 'world-atlas/countries-110m.json'

const W = 360
const H = 480

// Coordonnées géographiques réelles
const CITIES = [
  { name: 'DOUALA',     coord: [9.7679, 4.0511],  sawa: true  },
  { name: 'YAOUNDÉ ★', coord: [11.5174, 3.848],   capital: true },
  { name: 'BAFOUSSAM', coord: [10.417, 5.4797],   small: true },
  { name: 'GAROUA',    coord: [13.392, 9.3012],   small: true },
  { name: 'MAROUA',    coord: [14.316, 10.5908],  small: true },
  { name: 'KRIBI',     coord: [9.909, 2.9396],    small: true },
]

// Villages Sawa — dispersés autour de Douala (coordonnées réelles)
const SAWA_VILLAGES = [
  [9.77, 4.07],  // Deïdo
  [9.80, 4.05],  // Akwa
  [9.68, 4.06],  // Bonabéri
  [9.83, 4.04],  // Bali
  [9.74, 4.00],  // Bonanjo
  [9.76, 3.97],  // Bonadibong
  [9.90, 4.02],  // Bassa
  [9.65, 4.09],  // Bonabéri-Nord
]

// Zone SAWA / Littoral (frontière approx. de la région Littoral)
const SAWA_ZONE = {
  type: 'Feature',
  geometry: {
    type: 'Polygon',
    coordinates: [[
      [8.6, 4.6], [9.6, 4.7], [10.1, 4.4], [10.4, 3.8],
      [10.2, 2.8], [9.8, 2.0], [9.2, 2.1], [8.8, 2.7],
      [8.6, 3.5], [8.6, 4.6]
    ]]
  }
}

// Peuples — centres géographiques approximatifs
const PEOPLES = [
  { lines: ['HAUSA', 'KANURI'],           coord: [14.5, 11.8] },
  { lines: ['PEUL · FULBÉ'],              coord: [14.0, 8.5]  },
  { lines: ['BAMILEKE', 'GRASSFIELDS'],   coord: [10.4, 6.0]  },
  { lines: ['BETI · EWONDO'],             coord: [12.0, 3.4]  },
  { lines: ['BAKA · MAKA'],               coord: [14.3, 4.2]  },
  { lines: ['BASSA · BALONG'],            coord: [10.6, 3.1]  },
]

export default function CameroonMap() {
  const { cPath, sawaPath, cities, villages, peoples } = useMemo(() => {
    const countries = feature(topoData, topoData.objects.countries)
    const cameroon = countries.features.find(f => f.id === '120')

    const proj = geoMercator().fitExtent([[14, 14], [W - 14, H - 14]], cameroon)
    const path = geoPath(proj)

    return {
      cPath:    path(cameroon),
      sawaPath: path(SAWA_ZONE),
      cities:   CITIES.map(c => ({ ...c, xy: proj(c.coord) })),
      villages: SAWA_VILLAGES.map(c => proj(c)),
      peoples:  PEOPLES.map(p => ({ ...p, xy: proj(p.coord) })),
    }
  }, [])

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="cmrGlow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <radialGradient id="sawaRg" cx="42%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#E87722" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#E87722" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Atlantique */}
      <text x="8" y={H - 30} fontFamily="Barlow Condensed" fontSize="7"
        fill="#1655C0" fillOpacity="0.55" writingMode="vertical-rl" letterSpacing="1">
        ATLANTIQUE
      </text>

      {/* Contour Cameroun — vraie frontière Natural Earth 50m */}
      <path d={cPath} fill="#0d2a5e" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />

      {/* Zone SAWA / Région Littoral */}
      <path d={sawaPath} fill="url(#sawaRg)" />
      <path d={sawaPath} fill="none" stroke="#E87722" strokeWidth="1.4" strokeOpacity="0.75"
        strokeDasharray="300" strokeDashoffset="300">
        <animate attributeName="stroke-dashoffset" from="300" to="0" dur="2.2s" begin="0.4s" fill="freeze" />
      </path>

      {/* Divisions régionales subtiles */}
      <line x1="40" y1="195" x2="330" y2="205" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 5" />
      <line x1="40" y1="275" x2="330" y2="280" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 5" />

      {/* Labels peuples */}
      {peoples.map((p) => p.xy && (
        <g key={p.lines[0]} opacity="0">
          <animate attributeName="opacity" from="0" to="0.65" begin="1.2s" dur="0.8s" fill="freeze" />
          {p.lines.map((line, k) => (
            <text key={k} x={p.xy[0]} y={p.xy[1] + k * 10} textAnchor="middle"
              fontFamily="Barlow Condensed" fontSize="9" fontWeight="600"
              fill="rgba(255,255,255,0.6)" letterSpacing="0.8">
              {line}
            </text>
          ))}
        </g>
      ))}

      {/* Label SAWA — orange */}
      {cities[0]?.xy && (
        <g opacity="0">
          <animate attributeName="opacity" from="0" to="1" begin="1.8s" dur="0.6s" fill="freeze" />
          <text x={cities[0].xy[0] - 20} y={cities[0].xy[1] - 32} textAnchor="middle"
            fontFamily="Oswald" fontSize="12" fontWeight="700" fill="#E87722" letterSpacing="2">
            SAWA
          </text>
          <text x={cities[0].xy[0] - 20} y={cities[0].xy[1] - 21} textAnchor="middle"
            fontFamily="Barlow Condensed" fontSize="7.5" fill="rgba(232,119,34,0.7)" letterSpacing="1">
            LITTORAL
          </text>
        </g>
      )}

      {/* Villes secondaires */}
      {cities.filter(c => c.capital || c.small).map((c) => c.xy && (
        <g key={c.name} opacity="0">
          <animate attributeName="opacity" from="0" to="1" begin="0.8s" dur="0.5s" fill="freeze" />
          <circle cx={c.xy[0]} cy={c.xy[1]} r={c.capital ? 3.5 : 2.5}
            fill={c.capital ? '#1655C0' : 'rgba(255,255,255,0.35)'} />
          <text x={c.xy[0] + 5} y={c.xy[1] + 3.5}
            fontFamily="Barlow Condensed" fontSize={c.capital ? 8.5 : 7.5}
            fill={c.capital ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.35)'}>
            {c.name}
          </text>
        </g>
      ))}

      {/* Douala — marqueur principal */}
      {cities[0]?.xy && (
        <g opacity="0">
          <animate attributeName="opacity" from="0" to="1" begin="1.6s" dur="0.5s" fill="freeze" />
          <circle cx={cities[0].xy[0]} cy={cities[0].xy[1]} r="18"
            fill="#E87722" opacity="0.1" filter="url(#cmrGlow)">
            <animate attributeName="r" values="18;25;18" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx={cities[0].xy[0]} cy={cities[0].xy[1]} r="6" fill="#E87722" />
          <circle cx={cities[0].xy[0]} cy={cities[0].xy[1]} r="2.5" fill="#fff" />
          <text x={cities[0].xy[0] + 9} y={cities[0].xy[1] - 3}
            fontFamily="Oswald" fontSize="11" fontWeight="700" fill="#E87722" letterSpacing="1.2">
            DOUALA
          </text>
          <text x={cities[0].xy[0] + 9} y={cities[0].xy[1] + 8}
            fontFamily="Barlow Condensed" fontSize="7.5" fill="rgba(255,255,255,0.45)">
            TERRITOIRE SAWA
          </text>
        </g>
      )}

      {/* Pins villages Sawa */}
      {villages.map((xy, i) => xy && (
        <g key={i} opacity="0">
          <animate attributeName="opacity" from="0" to="1"
            begin={`${2.0 + i * 0.1}s`} dur="0.4s" fill="freeze" />
          <circle cx={xy[0]} cy={xy[1]} r="6" fill="#E87722" opacity="0.12">
            <animate attributeName="r" values="6;10;6" dur="2.5s"
              begin={`${i * 0.3}s`} repeatCount="indefinite" />
          </circle>
          <circle cx={xy[0]} cy={xy[1]} r="2.5" fill="#E87722" />
        </g>
      ))}

      {/* Wouri */}
      {cities[0]?.xy && (
        <path
          d={`M${cities[0].xy[0]},${cities[0].xy[1] + 6} Q${cities[0].xy[0] - 6},${cities[0].xy[1] + 18} ${cities[0].xy[0] - 10},${cities[0].xy[1] + 32}`}
          stroke="rgba(22,85,192,0.55)" strokeWidth="1.8" fill="none" strokeLinecap="round"
        />
      )}

      {/* Légende */}
      <g opacity="0">
        <animate attributeName="opacity" from="0" to="1" begin="2.8s" dur="0.5s" fill="freeze" />
        <rect x={W - 115} y={H - 36} width="8" height="8" fill="#E87722" opacity="0.55" />
        <text x={W - 103} y={H - 30} fontFamily="Barlow Condensed" fontSize="8"
          fill="rgba(255,255,255,0.4)" letterSpacing="0.5">PEUPLES SAWA</text>
        <circle cx={W - 111} cy={H - 18} r="3" fill="rgba(255,255,255,0.3)" />
        <text x={W - 103} y={H - 14} fontFamily="Barlow Condensed" fontSize="8"
          fill="rgba(255,255,255,0.4)" letterSpacing="0.5">AUTRES PEUPLES</text>
      </g>

      {/* Titre */}
      <text x={W / 2} y="10" textAnchor="middle" fontFamily="Oswald" fontSize="9"
        fill="rgba(255,255,255,0.14)" letterSpacing="5">CAMEROUN</text>
    </svg>
  )
}

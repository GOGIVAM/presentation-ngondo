import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'
import logoNgondo from '../../assets/logo-ngondo.png'
import { geoNaturalEarth1, geoPath, geoGraticule } from 'd3-geo'
import { feature } from 'topojson-client'
import topoData from 'world-atlas/countries-110m.json'


// ── Real geo data (computed once at module level) ──────────────────────────
const W = 800, H = 400
const sphere    = { type: 'Sphere' }
const proj      = geoNaturalEarth1().fitExtent([[18, 12], [W - 18, H - 12]], sphere)
const pathGen   = geoPath(proj)
const gratMinor = geoGraticule().step([10, 10])
const gratMajor = geoGraticule().step([30, 30])
const countries = feature(topoData, topoData.objects.countries)

const DOUALA_LL = [9.77, 4.05]
const DOUALA_XY = proj(DOUALA_LL)

const DESTINATIONS = [
  { city: 'LIBREVILLE',  ll: [9.45,   0.39]  },
  { city: 'ABIDJAN',     ll: [-4.01,  5.36]  },
  { city: 'PARIS',       ll: [2.35,  48.86]  },
  { city: 'GENÈVE',      ll: [6.14,  46.20]  },
  { city: 'MADRID',      ll: [-3.70, 40.42]  },
  { city: 'BRUXELLES',   ll: [4.35,  50.85]  },
  { city: 'LONDRES',     ll: [-0.13, 51.51]  },
  { city: 'BERLIN',      ll: [13.41, 52.52]  },
  { city: 'MONTRÉAL',    ll: [-73.57, 45.50] },
  { city: 'NEW YORK',    ll: [-74.01, 40.71] },
  { city: 'WASHINGTON',  ll: [-77.04, 38.91] },
]

const DEST_DATA = DESTINATIONS.map(d => ({
  ...d,
  xy:  proj(d.ll),
  arc: pathGen({ type: 'LineString', coordinates: [DOUALA_LL, d.ll] }),
}))

const EQUATOR_PATH = pathGen({
  type: 'LineString',
  coordinates: Array.from({ length: 361 }, (_, i) => [i - 180, 0]),
})

function WorldMap() {
  return (
    <svg viewBox="0 0 800 400"
      style={{ width: '100%', height: '100%', overflow: 'visible' }}
      aria-hidden="true">
      <defs>
        <filter id="s1-arc-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.5" result="b" />
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="s1-dot-glow" x="-150%" y="-150%" width="400%" height="400%">
          <feGaussianBlur stdDeviation="3.5" result="b" />
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <radialGradient id="s1-ocean" cx="50%" cy="44%" r="55%">
          <stop offset="0%"   stopColor="#0d2847" />
          <stop offset="100%" stopColor="#061020" />
        </radialGradient>
        <clipPath id="s1-sphere-clip">
          <path d={pathGen(sphere)} />
        </clipPath>
      </defs>

      {/* Ocean */}
      <path d={pathGen(sphere)} fill="url(#s1-ocean)" />

      {/* Fine graticule (10°) */}
      <path d={pathGen(gratMinor())}
        stroke="#1e3d5c" strokeWidth="0.3" fill="none"
        clipPath="url(#s1-sphere-clip)" />

      {/* Major graticule (30°) */}
      <path d={pathGen(gratMajor())}
        stroke="#2a5070" strokeWidth="0.6" fill="none"
        clipPath="url(#s1-sphere-clip)" opacity="0.6" />

      {/* Equator highlight */}
      <path d={EQUATOR_PATH}
        stroke="#3a7090" strokeWidth="0.9" fill="none"
        clipPath="url(#s1-sphere-clip)" opacity="0.6" />

      {/* Country fills */}
      <g clipPath="url(#s1-sphere-clip)">
        {countries.features.map((f, i) => (
          <path key={i} d={pathGen(f)}
            fill="#14304f" stroke="#1c456e" strokeWidth="0.5" />
        ))}
      </g>

      {/* Arc glow halos */}
      <g clipPath="url(#s1-sphere-clip)">
        {DEST_DATA.map(({ city, arc }) => arc && (
          <path key={city} d={arc}
            fill="none" stroke="#E87722" strokeWidth="3"
            strokeOpacity="0.12" filter="url(#s1-arc-glow)" />
        ))}
      </g>

      {/* Arc lines */}
      <g clipPath="url(#s1-sphere-clip)">
        {DEST_DATA.map(({ city, arc }) => arc && (
          <g key={city}>
            <path d={arc} fill="none" stroke="#E87722" strokeWidth="1.1" strokeOpacity="0.5" />
            <path d={arc} fill="none" stroke="#ffd0a0" strokeWidth="0.35" strokeOpacity="0.28" />
          </g>
        ))}
      </g>

      {/* Animated particles */}
      <g clipPath="url(#s1-sphere-clip)">
        {DEST_DATA.map(({ city, arc }, i) => arc && (
          <circle key={city} r="2.4" fill="#E87722">
            <animateMotion
              path={arc}
              dur={`${4.0 + (i % 5) * 0.55}s`}
              begin={`${i * 0.38}s`}
              repeatCount="indefinite" />
            <animate attributeName="fill-opacity"
              values="0;1;1;0" keyTimes="0;0.06;0.9;1"
              dur={`${4.0 + (i % 5) * 0.55}s`}
              begin={`${i * 0.38}s`}
              repeatCount="indefinite" />
          </circle>
        ))}
      </g>

      {/* Destination dots */}
      {DEST_DATA.map(({ city, xy }) => xy && (
        <g key={city} filter="url(#s1-dot-glow)">
          <circle cx={xy[0]} cy={xy[1]} r="6.5" fill="#E87722" fillOpacity="0.12" />
          <circle cx={xy[0]} cy={xy[1]} r="3"   fill="#E87722" fillOpacity="0.65" />
          <circle cx={xy[0]} cy={xy[1]} r="1.4" fill="#fff"    fillOpacity="0.92" />
        </g>
      ))}

      {/* Douala — origin */}
      <g filter="url(#s1-dot-glow)">
        <circle cx={DOUALA_XY[0]} cy={DOUALA_XY[1]} r="14"  fill="#E87722" fillOpacity="0.08" />
        <circle cx={DOUALA_XY[0]} cy={DOUALA_XY[1]} r="8"   fill="#E87722" fillOpacity="0.2" />
        <circle cx={DOUALA_XY[0]} cy={DOUALA_XY[1]} r="4.5" fill="#E87722" fillOpacity="0.9" />
        <circle cx={DOUALA_XY[0]} cy={DOUALA_XY[1]} r="2"   fill="#fff" />
        <circle cx={DOUALA_XY[0]} cy={DOUALA_XY[1]} r="10" fill="none"
          stroke="#E87722" strokeWidth="1.2" strokeOpacity="0.55">
          <animate attributeName="r"              values="10;26;10"    dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="stroke-opacity" values="0.55;0;0.55" dur="2.4s" repeatCount="indefinite" />
        </circle>
      </g>

      <text x={DOUALA_XY[0] + 15} y={DOUALA_XY[1] + 4}
        fontFamily="'Barlow Condensed', sans-serif" fontWeight="700"
        fontSize="10" fill="#E87722" letterSpacing="0.12em">
        DOUALA
      </text>

      {/* Sphere border */}
      <path d={pathGen(sphere)}
        fill="none" stroke="rgba(232,119,34,0.2)" strokeWidth="1.5" />
    </svg>
  )
}

export default function S1_Ouverture() {
  return (
    <SlideLayout bg="dark">

      {/* Carte monde en fond */}
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        opacity: 0.62,
        padding: '2vh 3vw'
      }}>
        <WorldMap />
      </div>

      {/* Vignette radiale */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, transparent 25%, rgba(7,18,40,0.58) 72%, rgba(7,18,40,0.95) 100%)',
        pointerEvents: 'none'
      }} />

      {/* Contenu */}
      <div style={{
        position: 'absolute', inset: 0, padding: '5vh 8vw',
        display: 'flex', flexDirection: 'column', justifyContent: 'center'
      }}>
        <div className="fade-up" style={{
          background: '#FFFFFF', borderRadius: 8, padding: 10,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          alignSelf: 'flex-start'
        }}>
          <img src={logoNgondo} alt="Ngondo" style={{ width: 120, display: 'block' }} />
        </div>

        <div className="oswald fade-up" style={{
          fontSize: 'clamp(4rem, 7.5vw, 7.5rem)', color: '#E87722',
          marginTop: 28, lineHeight: 0.9, letterSpacing: '-0.01em',
          animationDelay: '0.3s'
        }}>
          DIASPORA<br />MONDIALE
        </div>

        <p className="fade-up" style={{
          color: 'rgba(255,255,255,0.65)', marginTop: 28,
          fontSize: 'clamp(1rem, 1.5vw, 1.35rem)',
          lineHeight: 1.5, maxWidth: 520, animationDelay: '0.6s',
          fontFamily: "'Barlow Condensed', sans-serif"
        }}>
          La communauté Sawa dispersée à travers le monde, réunie sur une plateforme numérique pensée pour elle.
        </p>

        <div className="fade-up" style={{ marginTop: 36, animationDelay: '0.9s' }}>
          <span style={{
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.3)'
          }}>
            PROJET 3 — PLATEFORME DIASPORA
          </span>
        </div>
      </div>
    </SlideLayout>
  )
}

import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

// ── Equirectangular texture: 820×410px (2:1 = full 360°×180°) ──
// Center: Douala 4°N 9.7°E
//   tile_x = 820*(9.7+180)/360 = 432   offset_x = 260-432 = -172
//   tile_y = 410*(90-4)/180   = 196   offset_y = 260-205 = +55
// Rotation: from translate(-172 55) → translate(-992 55) over 40s

// City positions in globe SVG (tile_x + offset_x, tile_y + offset_y)
const DOUALA  = { x: 260, y: 251 }
const CITIES  = [
  { name: 'PARIS',     x: 244, y: 149, delay: 2.5 },
  { name: 'BRUXELLES', x: 248, y: 144, delay: 3.1 },
  { name: 'NEW YORK',  x:  70, y: 167, delay: 3.7 },
  { name: 'MONTRÉAL',  x:  71, y: 156, delay: 4.3 },
]

// Bézier control point: midpoint lifted upward
function ctrl(x1, y1, x2, y2) {
  const d = Math.hypot(x2 - x1, y2 - y1)
  return { cx: (x1 + x2) / 2, cy: (y1 + y2) / 2 - d * 0.32 }
}

// 70 stars — deterministic, spread across full viewport (%)
const STARS = [
  {x:3,y:8,r:1.2,o:0.14},{x:7,y:2,r:0.8,o:0.09},{x:12,y:15,r:1.0,o:0.11},
  {x:18,y:5,r:0.7,o:0.07},{x:24,y:20,r:1.3,o:0.13},{x:31,y:9,r:0.9,o:0.10},
  {x:38,y:3,r:1.1,o:0.12},{x:45,y:18,r:0.8,o:0.08},{x:51,y:7,r:1.2,o:0.13},
  {x:58,y:22,r:0.7,o:0.09},{x:65,y:4,r:1.0,o:0.11},{x:72,y:14,r:1.3,o:0.14},
  {x:79,y:8,r:0.9,o:0.10},{x:85,y:19,r:0.8,o:0.08},{x:92,y:3,r:1.1,o:0.12},
  {x:97,y:12,r:0.7,o:0.09},{x:5,y:35,r:1.0,o:0.08},{x:14,y:42,r:0.8,o:0.07},
  {x:22,y:30,r:1.2,o:0.10},{x:33,y:48,r:0.9,o:0.09},{x:42,y:38,r:0.7,o:0.07},
  {x:52,y:52,r:1.1,o:0.10},{x:61,y:33,r:0.8,o:0.08},{x:70,y:45,r:1.3,o:0.12},
  {x:80,y:28,r:0.9,o:0.09},{x:88,y:42,r:0.7,o:0.07},{x:95,y:36,r:1.0,o:0.10},
  {x:2,y:62,r:0.8,o:0.07},{x:10,y:70,r:1.1,o:0.11},{x:19,y:58,r:0.7,o:0.08},
  {x:28,y:75,r:1.2,o:0.12},{x:37,y:65,r:0.9,o:0.09},{x:46,y:80,r:0.8,o:0.08},
  {x:55,y:68,r:1.0,o:0.10},{x:63,y:77,r:0.7,o:0.07},{x:72,y:60,r:1.3,o:0.13},
  {x:81,y:72,r:0.9,o:0.09},{x:90,y:65,r:0.8,o:0.08},{x:97,y:78,r:1.0,o:0.10},
  {x:6,y:88,r:0.7,o:0.07},{x:15,y:93,r:1.1,o:0.11},{x:25,y:85,r:0.9,o:0.09},
  {x:35,y:96,r:0.8,o:0.08},{x:44,y:88,r:1.2,o:0.12},{x:54,y:92,r:0.7,o:0.07},
  {x:64,y:85,r:1.0,o:0.10},{x:74,y:94,r:0.9,o:0.09},{x:84,y:88,r:0.8,o:0.08},
  {x:93,y:95,r:1.1,o:0.11},{x:48,y:12,r:1.4,o:0.15},{x:78,y:55,r:1.4,o:0.13},
  {x:22,y:52,r:1.3,o:0.12},{x:66,y:18,r:1.2,o:0.12},{x:90,y:82,r:1.3,o:0.13},
  {x:35,y:22,r:0.6,o:0.06},{x:55,y:35,r:0.6,o:0.06},{x:75,y:88,r:0.6,o:0.06},
  {x:8,y:48,r:0.6,o:0.06},{x:88,y:12,r:0.6,o:0.06},{x:44,y:60,r:1.5,o:0.16},
  {x:16,y:78,r:1.4,o:0.14},{x:62,y:55,r:0.5,o:0.05},{x:82,y:35,r:0.5,o:0.05},
  {x:28,y:38,r:1.3,o:0.12},{x:58,y:78,r:0.7,o:0.07},{x:92,y:52,r:1.2,o:0.11},
  {x:12,y:62,r:0.9,o:0.08},{x:76,y:70,r:1.1,o:0.10},{x:42,y:72,r:0.6,o:0.06},
]

export default function S1_Ouverture() {
  return (
    <SlideLayout bg="dark">

      {/* ── Stars background (full slide) ── */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{ position:'absolute', inset:0, width:'100%', height:'100%',
                 pointerEvents:'none', zIndex:1 }}
      >
        {STARS.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r * 0.4} fill="#fff" opacity={s.o}>
            {i % 7 === 0 && (
              <animate attributeName="opacity"
                values={`${s.o};${s.o * 0.3};${s.o}`}
                dur={`${3 + (i % 4)}s`}
                begin={`${(i * 0.3) % 4}s`}
                repeatCount="indefinite"
              />
            )}
          </circle>
        ))}
      </svg>

      {/* ── Globe container ── */}
      <div style={{ position:'absolute', inset:0, display:'flex',
                    alignItems:'center', justifyContent:'center', zIndex:2 }}>
        <svg
          viewBox="0 0 520 520"
          style={{
            height:'90%', width:'auto',
            filter:'drop-shadow(0 0 56px rgba(22,85,192,0.40)) drop-shadow(0 0 120px rgba(22,85,192,0.18))'
          }}
          aria-label="Globe terrestre — présence mondiale de la diaspora Sawa"
        >
          <defs>

            {/* ── Sphere shading: dark edges → 3-D depth ── */}
            <radialGradient id="s1-shade" cx="38%" cy="33%" r="70%">
              <stop offset="0%"   stopColor="rgba(26,63,122,0)"     />
              <stop offset="48%"  stopColor="rgba(7,18,40,0.28)"    />
              <stop offset="78%"  stopColor="rgba(4,11,24,0.72)"    />
              <stop offset="100%" stopColor="rgba(2,7,16,0.97)"     />
            </radialGradient>

            {/* Specular sheen top-left */}
            <radialGradient id="s1-spec" cx="30%" cy="26%" r="38%">
              <stop offset="0%"   stopColor="rgba(150,200,255,0.14)" />
              <stop offset="100%" stopColor="rgba(150,200,255,0)"    />
            </radialGradient>

            {/* Atmosphere halo */}
            <radialGradient id="s1-atmos" cx="50%" cy="50%" r="50%">
              <stop offset="78%"  stopColor="rgba(22,85,192,0)"     />
              <stop offset="94%"  stopColor="rgba(40,105,220,0.28)" />
              <stop offset="100%" stopColor="rgba(22,85,192,0)"     />
            </radialGradient>

            {/* Douala glow */}
            <radialGradient id="s1-doua" cx="50%" cy="50%" r="50%">
              <stop offset="0%"   stopColor="#E87722" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#E87722" stopOpacity="0"   />
            </radialGradient>

            {/* City glow filter */}
            <filter id="s1-glow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="5" result="b"/>
              <feMerge>
                <feMergeNode in="b"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>

            {/* Arc glow */}
            <filter id="s1-arcglow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="b"/>
              <feMerge>
                <feMergeNode in="b"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>

            {/* Ocean gradient */}
            <linearGradient id="s1-ocean" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%"   stopColor="#091a38" />
              <stop offset="50%"  stopColor="#0b2047" />
              <stop offset="100%" stopColor="#071228" />
            </linearGradient>

            {/* ── Rotating equirectangular map texture ── */}
            <pattern id="s1-map"
              x="0" y="0" width="820" height="410"
              patternUnits="userSpaceOnUse"
            >
              {/* Rotate: Douala centered → full 360° in 40 s */}
              <animateTransform
                attributeName="patternTransform"
                type="translate"
                from="-172 55"
                to="-992 55"
                dur="40s"
                repeatCount="indefinite"
                calcMode="linear"
              />

              {/* Ocean */}
              <rect width="820" height="410" fill="url(#s1-ocean)" />

              {/* Latitude grid */}
              {[-60,-30,30,60].map(lat => (
                <line key={lat}
                  x1="0" y1={410*(90-lat)/180} x2="820" y2={410*(90-lat)/180}
                  stroke="rgba(70,130,220,0.20)" strokeWidth="0.65"
                />
              ))}
              {/* Equator brighter */}
              <line x1="0" y1="205" x2="820" y2="205"
                stroke="rgba(70,130,220,0.38)" strokeWidth="1" />

              {/* Longitude grid every 30° */}
              {[0,30,60,90,120,150,180,210,240,270,300,330].map(lon => (
                <line key={lon}
                  x1={820*lon/360} y1="0" x2={820*lon/360} y2="410"
                  stroke="rgba(70,130,220,0.16)" strokeWidth="0.6"
                />
              ))}

              {/* ── Continents (equirectangular coordinates) ── */}

              {/* Africa */}
              <path d="
                M398,125 L428,120 L455,122 L484,128 L526,175
                L511,202 L502,228 L490,254 L466,278 L451,282
                L438,272 L424,255 L415,238 L411,218 L415,205
                L420,196 L408,194 L394,195 L378,186 L366,174
                L368,158 L374,144 L382,131 Z
              " fill="#1655C0" opacity="0.58"
                stroke="rgba(130,175,255,0.38)" strokeWidth="0.7"/>

              {/* Cameroon/Sawa homeland marker */}
              <circle cx="432" cy="196" r="10" fill="#E87722" opacity="0.88" />
              <circle cx="432" cy="196" r="4.5" fill="#fff" opacity="0.95" />

              {/* Europe */}
              <path d="
                M389,120 L395,106 L396,86 L397,72 L406,60
                L422,50 L442,48 L462,53 L472,64 L474,80
                L470,96 L464,108 L450,118 L432,120 L410,118 Z
              " fill="#1655C0" opacity="0.50"
                stroke="rgba(130,175,255,0.30)" strokeWidth="0.6"/>

              {/* North + South America east coast */}
              <path d="
                M282,82 L255,88 L242,102 L238,112 L228,130
                L218,150 L212,168 L210,188 L220,198 L230,202
                L238,215 L244,235 L255,258 L262,280 L262,306
                L248,320 L238,306 L228,282 L222,258 L215,228
                L210,202 L212,178 L218,155 L222,132 L228,110
                L236,94 L248,82 L265,75 Z
              " fill="#1655C0" opacity="0.40"
                stroke="rgba(130,175,255,0.22)" strokeWidth="0.6"/>

              {/* Arabian peninsula + South Asia */}
              <path d="
                M502,148 L520,142 L538,140 L552,148 L558,162
                L555,178 L545,192 L530,198 L514,192 L502,178 Z
              " fill="#1655C0" opacity="0.32"
                stroke="rgba(130,175,255,0.18)" strokeWidth="0.5"/>

              {/* India */}
              <path d="
                M567,152 L585,146 L595,158 L595,178 L585,202
                L572,212 L558,205 L556,185 L560,162 Z
              " fill="#1655C0" opacity="0.30"
                stroke="rgba(130,175,255,0.16)" strokeWidth="0.5"/>

              {/* SE Asia / Malay */}
              <path d="
                M635,142 L660,138 L675,148 L672,162 L658,168
                L642,162 Z
              " fill="#1655C0" opacity="0.25"
                stroke="rgba(130,175,255,0.14)" strokeWidth="0.5"/>
            </pattern>

            {/* Clip to sphere */}
            <clipPath id="s1-clip">
              <circle cx="260" cy="260" r="244" />
            </clipPath>
          </defs>

          {/* ── 1. Rotating map (clipped) ── */}
          <g clipPath="url(#s1-clip)">
            <circle cx="260" cy="260" r="244" fill="url(#s1-map)" />
          </g>

          {/* ── 2. Shading overlay (3-D depth) ── */}
          <circle cx="260" cy="260" r="244" fill="url(#s1-shade)" />

          {/* ── 3. Specular sheen ── */}
          <circle cx="260" cy="260" r="244" fill="url(#s1-spec)" />

          {/* ── 4. Sphere outline ── */}
          <circle cx="260" cy="260" r="244"
            fill="none" stroke="rgba(100,155,225,0.28)" strokeWidth="1.5" />

          {/* ── 5. Atmosphere halo ── */}
          <circle cx="260" cy="260" r="254" fill="url(#s1-atmos)" />

          {/* ── 6. Douala homeland — always visible, glowing ── */}
          <g filter="url(#s1-glow)">
            <circle cx="260" cy="251" r="36" fill="url(#s1-doua)" />
            <circle cx="260" cy="251" r="16" fill="#E87722">
              <animate attributeName="r"       values="16;21;16"   dur="2.8s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="1;0.65;1"   dur="2.8s" repeatCount="indefinite" />
            </circle>
            <circle cx="260" cy="251" r="6" fill="#fff" />
            <text x="260" y="278" textAnchor="middle"
              fontFamily="Oswald" fontSize="11" fontWeight="700" letterSpacing="1"
              fill="#E87722">DOUALA</text>
          </g>

          {/* ── 7. Diaspora arcs + city markers ── */}
          {CITIES.map((city) => {
            const { cx: bcx, cy: bcy } = ctrl(DOUALA.x, DOUALA.y, city.x, city.y)
            const arcDelay = `${city.delay}s`
            const dotDelay = `${city.delay + 1.5}s`
            return (
              <g key={city.name}>
                {/* Arc path */}
                <path
                  d={`M${DOUALA.x},${DOUALA.y} Q${bcx},${bcy} ${city.x},${city.y}`}
                  stroke="#E87722" strokeWidth="1.4" fill="none" opacity="0.72"
                  strokeDasharray="500" strokeDashoffset="500"
                  filter="url(#s1-arcglow)"
                >
                  <animate attributeName="stroke-dashoffset"
                    from="500" to="0"
                    begin={arcDelay} dur="1.5s" fill="freeze"
                    calcMode="spline" keyTimes="0;1" keySplines="0.16 1 0.3 1"
                  />
                </path>

                {/* City dot */}
                <g filter="url(#s1-glow)" opacity="0">
                  <animate attributeName="opacity"
                    from="0" to="1" begin={dotDelay} dur="0.6s" fill="freeze" />
                  <circle cx={city.x} cy={city.y} r="14"
                    fill="#1655C0" opacity="0.18" />
                  <circle cx={city.x} cy={city.y} r="7" fill="#1655C0">
                    <animate attributeName="r" values="7;10;7"
                      dur="3s" begin={dotDelay} repeatCount="indefinite" />
                  </circle>
                  <circle cx={city.x} cy={city.y} r="3" fill="#fff" />
                  {/* Label */}
                  <text
                    x={city.x}
                    y={city.y - 15}
                    textAnchor="middle"
                    fontFamily="Oswald" fontSize="9" fontWeight="700" letterSpacing="0.8"
                    fill="rgba(255,255,255,0.88)"
                  >
                    {city.name}
                  </text>
                </g>
              </g>
            )
          })}
        </svg>
      </div>

      {/* ── Gradient fade at bottom (titre lisible) ── */}
      <div style={{
        position:'absolute', bottom:0, left:0, right:0, height:'38%',
        background:'linear-gradient(to top, rgba(7,18,40,0.96) 10%, rgba(7,18,40,0) 100%)',
        pointerEvents:'none', zIndex:3
      }} />

      {/* ── Titre ── */}
      <div className="fade-up" style={{
        position:'absolute', bottom:'4vh', left:'6vw', right:'6vw',
        zIndex:4, animationDelay:'1.2s'
      }}>
        <div style={{
          fontFamily:"'Barlow Condensed', sans-serif", fontWeight:700,
          fontSize:'0.7rem', letterSpacing:'0.22em', textTransform:'uppercase',
          color:'#E87722', marginBottom:14
        }}>
          PROJET 3 — DIASPORA.NGONDO.CM
        </div>
        <h1 className="oswald" style={{
          fontSize:'clamp(3rem, 5.5vw, 5.8rem)', color:'#fff',
          lineHeight:1.0, letterSpacing:'-0.01em'
        }}>
          LE NGONDO<br />
          <span style={{ color:'#E87722' }}>SANS FRONTIÈRES</span>
        </h1>
        <div style={{
          display:'flex', alignItems:'baseline', gap:24, marginTop:18,
          flexWrap:'wrap'
        }}>
          <p style={{
            color:'rgba(255,255,255,0.55)', fontSize:'1rem',
            fontFamily:"'Barlow Condensed', sans-serif", letterSpacing:'0.04em'
          }}>
            Paris · Bruxelles · New York · Montréal · Londres
          </p>
          <span style={{
            fontFamily:"'Barlow Condensed', sans-serif", fontWeight:700,
            fontSize:'0.65rem', letterSpacing:'0.18em', textTransform:'uppercase',
            color:'rgba(255,255,255,0.28)', flexShrink:0
          }}>
            Est. 2M Sawa dans le monde
          </span>
        </div>
      </div>

    </SlideLayout>
  )
}

import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'
import Globe3D from '../../components/svg/Globe3D.jsx'

export default function S5_CarteMoniale() {
  return (
    <SlideLayout bg="dark">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>
        <div className="eyebrow fade-up">CARTE MONDIALE DIASPORA</div>
        <h2 className="oswald fade-up" style={{
          fontSize: 'clamp(1.6rem, 2.6vw, 2.6rem)', color: '#fff', marginTop: 16,
          lineHeight: 1.15, animationDelay: '0.2s', maxWidth: '70%'
        }}>
          Je vois qui est Sawa <span style={{ color: '#E87722' }}>près de moi</span>.<br />
          <span style={{ fontSize: '0.7em' }}>Effet de communauté immédiat.</span>
        </h2>

        <div style={{
          display: 'grid', gridTemplateColumns: '60% 40%',
          marginTop: 24, gap: 32, height: 'calc(100% - 180px)'
        }}>
          {/* Globe */}
          <div className="fade-in" style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            animationDelay: '0.4s'
          }}>
            <Globe3D size={380} showLabels={true} />
          </div>

          {/* Right panel */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 20 }}>

            {/* Live counter */}
            <div className="fade-up" style={{
              animationDelay: '0.6s', padding: 24,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)'
            }}>
              <div className="oswald" style={{
                color: 'rgba(255,255,255,0.55)', fontSize: '0.8rem', letterSpacing: '0.12em'
              }}>
                COMPTEUR LIVE
              </div>
              <div className="oswald" style={{
                color: '#E87722', fontSize: 'clamp(3.5rem, 5vw, 5rem)',
                marginTop: 12, lineHeight: 1, letterSpacing: '-0.02em'
              }}>
                <CountUp end={486} duration={2500} />
              </div>
              <div style={{ color: 'rgba(255,255,255,0.75)', marginTop: 8, fontSize: '1rem' }}>
                Membres Sawa connectés à travers le monde
              </div>
            </div>

            {/* Cluster stats */}
            <div className="fade-up" style={{ animationDelay: '0.9s' }}>
              {[
                { city: 'PARIS',     count: 142 },
                { city: 'NEW YORK',  count:  87 },
                { city: 'BRUXELLES', count:  64 },
                { city: 'MONTRÉAL',  count:  53 },
              ].map((c, i) => (
                <div key={c.city} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '8px 0',
                  borderBottom: i < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none'
                }}>
                  <span className="oswald" style={{
                    color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', letterSpacing: '0.1em'
                  }}>
                    {c.city}
                  </span>
                  <span className="oswald" style={{
                    color: '#E87722', fontSize: '1.1rem', letterSpacing: '-0.01em'
                  }}>
                    {c.count}
                  </span>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="fade-up" style={{
              animationDelay: '1.2s', padding: 18,
              borderLeft: '3px solid #E87722', background: 'rgba(255,255,255,0.03)'
            }}>
              <div style={{ color: '#fff', fontSize: '1rem', lineHeight: 1.5 }}>
                Recherche par ville, métier ou affiliation villageoise. Les rencontres ne sont
                plus laissées au hasard.
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  )
}

function CountUp({ end, duration }) {
  const ref = React.useRef(null)
  React.useEffect(() => {
    const start = Date.now()
    let raf
    const tick = () => {
      const progress = Math.min((Date.now() - start) / duration, 1)
      if (ref.current) ref.current.textContent = Math.floor(progress * end)
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [end, duration])
  return <span ref={ref}>0</span>
}

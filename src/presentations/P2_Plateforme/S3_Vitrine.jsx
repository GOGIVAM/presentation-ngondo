import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'
import IconShield from '../../components/svg/IconShield.jsx'

const FEATURES = [
  'Sceau cryptographique sur chaque communiqué',
  'QR Code de vérification publique',
  'Horodatage immuable des publications',
  'Archivage historique consultable'
]

const TIMELINE = [
  { ref: 'N°2026-01', date: '14 janv. 2026', title: 'Calendrier des rites 2026' },
  { ref: 'N°2026-02', date: '27 fév. 2026',  title: 'Désignation du Conseil des Anciens' },
  { ref: 'N°2026-03', date: '12 mars 2026',  title: 'Cérémonies du Ngondo 2026', active: true },
]

export default function S3_Vitrine() {
  return (
    <SlideLayout bg="white">
      <div style={{
        position: 'absolute', inset: 0, padding: '5vh 6vw',
        display: 'grid', gridTemplateColumns: '45% 55%', gap: 60
      }}>
        {/* Mockup gauche — communiqué officiel */}
        <div className="fade-up" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg viewBox="0 0 360 500" style={{
            maxWidth: 380, width: '100%',
            filter: 'drop-shadow(0 20px 48px rgba(0,0,0,0.13))'
          }} role="img" aria-label="Maquette d'un communiqué officiel ngondo.cm avec QR code et sceau cryptographique">
            <rect x="0" y="0" width="360" height="500" fill="#fff"
              stroke="#1655C0" strokeOpacity="0.12" strokeWidth="1" />

            {/* Header institutionnel */}
            <rect x="0" y="0" width="360" height="46" fill="#071228" />
            {/* Filet orange décoratif */}
            <rect x="0" y="46" width="360" height="3" fill="#E87722" />
            <text x="20" y="28" fontFamily="Oswald" fontWeight="700" fontSize="13" fill="#fff" letterSpacing="1.5">
              NGONDO.CM
            </text>
            <text x="200" y="28" fontFamily="Barlow Condensed" fontSize="11"
              fill="#E87722" letterSpacing="2" fontWeight="700">
              COMMUNIQUÉ OFFICIEL
            </text>

            {/* Sceau certifié */}
            <g transform="translate(286, 72)">
              <circle cx="0" cy="0" r="34" stroke="#E87722" strokeWidth="1.5" fill="none">
                <animate attributeName="r" values="34;37;34" dur="2.5s" repeatCount="indefinite" />
              </circle>
              <circle cx="0" cy="0" r="24" stroke="#E87722" strokeWidth="1" fill="none" />
              <circle cx="0" cy="0" r="14" fill="rgba(232,119,34,0.08)" />
              <text x="0" y="-4" textAnchor="middle" fontFamily="Oswald"
                fontSize="9" fill="#E87722" fontWeight="700" letterSpacing="1">CERTIFIÉ</text>
              <text x="0" y="8" textAnchor="middle" fontFamily="Barlow Condensed"
                fontSize="8" fill="#E87722">NGONDO.CM</text>
            </g>

            {/* Breadcrumb */}
            <text x="20" y="68" fontFamily="Barlow Condensed" fontSize="9"
              fill="rgba(13,27,46,0.35)" letterSpacing="0.5">
              Accueil &gt; Communiqués &gt; 2026-03
            </text>

            {/* Titre du communiqué */}
            <text x="20" y="90" fontFamily="Oswald" fontSize="17" fontWeight="700" fill="#0d1b2e">
              CALENDRIER OFFICIEL DES
            </text>
            <text x="20" y="112" fontFamily="Oswald" fontSize="17" fontWeight="700" fill="#0d1b2e">
              CÉRÉMONIES DU NGONDO 2026
            </text>

            {/* Méta-données */}
            <text x="20" y="134" fontFamily="Barlow Condensed" fontSize="11"
              fill="rgba(13,27,46,0.5)" letterSpacing="0.3">
              Secrétariat Général du Ngondo — 12 mars 2026
            </text>

            {/* Référence */}
            <rect x="20" y="144" width="100" height="16" fill="rgba(22,85,192,0.07)" rx="2" />
            <text x="26" y="156" fontFamily="Barlow Condensed" fontSize="10"
              fill="#1655C0" fontWeight="700">REF : N°2026-03</text>

            {/* Corps du texte simulé */}
            {[172, 188, 204, 220, 240, 256].map((y, i) => (
              <rect key={y} x="20" y={y}
                width={i === 5 ? 180 : i % 2 === 0 ? 316 : 296}
                height="8"
                fill="#0d1b2e"
                fillOpacity={0.08 + (i % 3) * 0.035}
                rx="2"
              />
            ))}

            {/* Filet orange de séparation */}
            <line x1="20" y1="276" x2="340" y2="276"
              stroke="#E87722" strokeWidth="0.8" strokeOpacity="0.4" />

            {/* QR Code — finder patterns réalistes */}
            <g transform="translate(20, 290)">
              {/* Fond QR */}
              <rect width="84" height="84" fill="#0d1b2e" rx="2" />
              {/* Zone blanche intérieure */}
              <rect x="4" y="4" width="76" height="76" fill="#fff" />

              {/* Finder pattern haut-gauche */}
              <rect x="6"  y="6"  width="22" height="22" fill="#0d1b2e" />
              <rect x="8"  y="8"  width="18" height="18" fill="#fff" />
              <rect x="11" y="11" width="12" height="12" fill="#0d1b2e" />

              {/* Finder pattern haut-droit */}
              <rect x="56" y="6"  width="22" height="22" fill="#0d1b2e" />
              <rect x="58" y="8"  width="18" height="18" fill="#fff" />
              <rect x="61" y="11" width="12" height="12" fill="#0d1b2e" />

              {/* Finder pattern bas-gauche */}
              <rect x="6"  y="56" width="22" height="22" fill="#0d1b2e" />
              <rect x="8"  y="58" width="18" height="18" fill="#fff" />
              <rect x="11" y="61" width="12" height="12" fill="#0d1b2e" />

              {/* Modules de données (zone centrale) */}
              {[
                [32,8],[36,8],[40,8],[44,8],
                [32,12],[40,12],[44,12],
                [36,16],[44,16],
                [32,20],[36,20],[40,20],
                [32,32],[36,32],[44,32],
                [40,36],[44,36],
                [32,40],[44,40],
                [36,44],[40,44],
                [32,52],[40,52],[44,52],
                [36,56],[44,56],
                [32,60],[36,60],[40,60],
              ].map(([x, y], i) => (
                <rect key={i} x={x} y={y} width="3" height="3" fill="#0d1b2e" />
              ))}
            </g>

            {/* Label QR */}
            <text x="118" y="308" fontFamily="Oswald" fontSize="11"
              fill="#0d1b2e" fontWeight="700" letterSpacing="0.5">
              VÉRIFIER L'AUTHENTICITÉ
            </text>
            <text x="118" y="324" fontFamily="Barlow Condensed" fontSize="10"
              fill="rgba(13,27,46,0.55)">
              ngondo.cm/verify/2026-03
            </text>

            {/* SHA-256 avec ellipse réaliste */}
            <rect x="118" y="332" width="208" height="16" fill="rgba(22,85,192,0.05)" rx="2" />
            <text x="124" y="343" fontFamily="Barlow Condensed" fontSize="9"
              fill="#E87722" letterSpacing="0.8" fontWeight="600">
              SHA-256 : a4f3c812...c721e98a
            </text>

            {/* Mini-timeline — 3 dernières publications */}
            <line x1="20" y1="382" x2="340" y2="382"
              stroke="rgba(22,85,192,0.12)" strokeWidth="1" />
            <text x="20" y="396" fontFamily="Barlow Condensed" fontSize="10"
              fill="rgba(13,27,46,0.4)" letterSpacing="1" fontWeight="700">
              PUBLICATIONS RÉCENTES
            </text>
            {TIMELINE.map((item, i) => (
              <g key={i}>
                <circle cx="30" cy={418 + i * 22} r="3"
                  fill={item.active ? '#E87722' : 'rgba(22,85,192,0.3)'} />
                {i < 2 && (
                  <line x1="30" y1={421 + i * 22} x2="30" y2={437 + i * 22}
                    stroke="rgba(22,85,192,0.2)" strokeWidth="1" />
                )}
                <text x="42" y={422 + i * 22}
                  fontFamily="Barlow Condensed" fontSize="10"
                  fill={item.active ? '#0d1b2e' : 'rgba(13,27,46,0.5)'}
                  fontWeight={item.active ? '700' : '400'}>
                  {item.ref} — {item.title}
                </text>
                <text x="42" y={432 + i * 22}
                  fontFamily="Barlow Condensed" fontSize="9"
                  fill="rgba(13,27,46,0.35)">
                  {item.date}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Droite : features */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div className="eyebrow fade-up">VITRINE INSTITUTIONNELLE</div>
          <h2 className="oswald fade-up" style={{
            fontSize: 'clamp(1.8rem, 2.8vw, 2.8rem)', color: '#0d1b2e',
            marginTop: 16, lineHeight: 1.15, animationDelay: '0.2s'
          }}>
            Chaque communiqué officiel<br />
            est désormais <span style={{ color: '#E87722' }}>infalsifiable.</span>
          </h2>

          <div style={{ marginTop: 36 }}>
            {FEATURES.map((f, i) => (
              <div key={i} className="fade-up" style={{
                display: 'flex', alignItems: 'center', gap: 16,
                padding: '14px 0',
                borderBottom: '1px solid rgba(22,85,192,0.1)',
                animationDelay: `${0.5 + i * 0.15}s`,
                transition: 'transform 300ms cubic-bezier(0.4,0,0.2,1)',
                cursor: 'default'
              }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateX(4px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'none'}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M2,10 L12,10" stroke="#E87722" strokeWidth="2"
                    strokeDasharray="10" strokeDashoffset="10">
                    <animate attributeName="stroke-dashoffset" from="10" to="0"
                      dur="0.6s" begin={`${0.6 + i * 0.15}s`} fill="freeze" />
                  </path>
                  <path d="M8,6 L12,10 L8,14" stroke="#E87722" strokeWidth="2"
                    fill="none" opacity="0" strokeLinecap="round" strokeLinejoin="round">
                    <animate attributeName="opacity" from="0" to="1"
                      begin={`${1.2 + i * 0.15}s`} dur="0.3s" fill="freeze" />
                  </path>
                </svg>
                <span style={{ fontSize: '1.1rem', color: '#0d1b2e' }}>{f}</span>
              </div>
            ))}
          </div>

          <div className="fade-up" style={{
            marginTop: 28, display: 'flex', alignItems: 'center', gap: 16,
            animationDelay: '1.6s',
            padding: '20px 24px',
            background: 'rgba(22,85,192,0.04)',
            border: '1px solid rgba(22,85,192,0.1)',
            borderRadius: 4,
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
          }}>
            <IconShield size={48} />
            <div>
              <div className="oswald" style={{ color: '#0d1b2e', fontSize: '1.05rem' }}>
                L'AUTHENTICITÉ COMME STANDARD
              </div>
              <div style={{ color: 'rgba(13,27,46,0.6)', fontSize: '0.95rem', marginTop: 4 }}>
                Aucun communiqué hors plateforme ne peut être validé.
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  )
}

import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

const USAGES = [
  {
    num: '01',
    title: 'ENCYCLOPÉDIE — GÉNÉRATION DE FICHES',
    desc: 'À partir des données collectées terrain (audio, vidéo, notes), Claude génère les ébauches de fiches encyclopédiques structurées en douala et français. Révision humaine obligatoire avant validation.',
    tag: 'API Claude · Batch',
    duree: 'Continu — Phase 1 & 2'
  },
  {
    num: '02',
    title: 'TRADUCTION & TRANSCRIPTION',
    desc: "Transcription des enregistrements oraux, traduction douala ↔ français ↔ anglais pour les sous-titres live, les fiches et le contenu éditorial. Supervision d'un locuteur natif.",
    tag: 'API Claude · Multilingue',
    duree: 'Continu — Phase 1 & 2'
  },
  {
    num: '03',
    title: 'ASSISTANT CULTUREL DIASPORA',
    desc: "Chatbot intelligent intégré à la plateforme diaspora — répond aux questions sur l'histoire Sawa, les villages, les traditions, l'arbre généalogique. Contexte culturel injecté via system prompt.",
    tag: 'API Claude · RAG · Temps réel',
    duree: 'Production — Phase 2+'
  },
  {
    num: '04',
    title: 'MODÉRATION DES CONTENUS',
    desc: 'Analyse automatique des contributions membres (textes, commentaires, uploads) pour détecter les contenus inappropriés avant révision humaine. Respect de la charte éditoriale du Ngondo.',
    tag: 'API Claude · Modération',
    duree: 'Production — Phase 2+'
  },
  {
    num: '05',
    title: 'COMMENTAIRES LIVE CULTURELS',
    desc: 'Pendant les diffusions live des cérémonies Ngondo, Claude fournit des commentaires culturels contextuels en temps réel — noms des rites, signification des symboles, histoire des pirogues.',
    tag: 'API Claude · Streaming',
    duree: 'Événementiel — Ngondo annuel'
  },
  {
    num: '06',
    title: 'NEWSLETTER & CONTENU ÉDITORIAL',
    desc: 'Aide à la rédaction de la newsletter privée des membres Contributeur+, des articles du média culturel, des communiqués. Révision humaine systématique avant publication.',
    tag: 'API Claude · Rédaction',
    duree: 'Continu — Phase 2+'
  },
]

const BESOINS_TECHNIQUES = [
  'Clé API Anthropic (plan API)',
  'Intégration côté serveur — Node.js / Python',
  'Gestion des tokens et du context window',
  'System prompts culturels Sawa (corpus de référence)',
  'Pipeline RAG — base vectorielle des contenus encyclopédiques',
  'Supervision humaine — relecteur culturel qualifié',
  'Logging & monitoring des appels API',
]

export default function S4_Claude() {
  return (
    <SlideLayout bg="dark">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>

        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
          marginBottom: 26 }}>
          <div>
            <div className="eyebrow fade-up" style={{ color: '#E87722' }}>PHASE 03 — BESOINS</div>
            <h2 className="oswald fade-up" style={{
              fontSize: 'clamp(1.8rem, 3vw, 3.2rem)', color: '#fff',
              marginTop: 10, lineHeight: 1.1, animationDelay: '0.2s'
            }}>
              Intégration de<br /><span style={{ color: '#E87722' }}>Claude (IA)</span>
            </h2>
          </div>
          <div className="fade-up" style={{
            animationDelay: '0.4s', textAlign: 'right',
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.22)', lineHeight: 1.9
          }}>
            API Anthropic<br />6 cas d'usage
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px 16px', marginBottom: 18 }}>
          {USAGES.map((item, i) => (
            <div key={item.num} className="fade-up" style={{
              padding: '13px 15px',
              background: 'rgba(255,255,255,0.03)',
              borderTop: '2px solid rgba(232,119,34,0.3)',
              animationDelay: `${0.4 + i * 0.1}s`
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 6 }}>
                <span className="oswald" style={{
                  fontSize: '1.4rem', color: '#E87722', opacity: 0.2,
                  lineHeight: 1, flexShrink: 0
                }}>{item.num}</span>
                <span className="oswald" style={{
                  fontSize: '0.78rem', color: '#fff',
                  letterSpacing: '0.06em', lineHeight: 1.3, paddingTop: 3
                }}>{item.title}</span>
              </div>
              <p style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: '0.78rem', color: 'rgba(255,255,255,0.46)',
                lineHeight: 1.5, marginBottom: 8
              }}>{item.desc}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 4 }}>
                <div style={{
                  fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
                  fontSize: '0.6rem', letterSpacing: '0.14em', textTransform: 'uppercase',
                  color: 'rgba(232,119,34,0.7)',
                  borderBottom: '1px solid rgba(232,119,34,0.2)', paddingBottom: 2
                }}>{item.tag}</div>
                <div style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: '0.6rem', letterSpacing: '0.1em',
                  color: 'rgba(255,255,255,0.2)'
                }}>{item.duree}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="fade-up" style={{
          animationDelay: '1.2s',
          padding: '12px 18px',
          background: 'rgba(22,85,192,0.12)',
          borderLeft: '3px solid rgba(22,85,192,0.6)',
          display: 'flex', alignItems: 'flex-start', gap: 20
        }}>
          <div className="oswald" style={{
            color: 'rgba(255,255,255,0.4)', fontSize: '0.7rem',
            letterSpacing: '0.14em', whiteSpace: 'nowrap', paddingTop: 2
          }}>BESOINS TECHNIQUES IA</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px 22px' }}>
            {BESOINS_TECHNIQUES.map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <div style={{ width: 3, height: 3, borderRadius: '50%', background: 'rgba(22,85,192,0.7)' }} />
                <span style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: '0.78rem', color: 'rgba(255,255,255,0.55)',
                  letterSpacing: '0.03em'
                }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideLayout>
  )
}

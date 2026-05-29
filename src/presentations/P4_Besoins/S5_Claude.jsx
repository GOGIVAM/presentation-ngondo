import React from 'react'
import SlideLayout from '../../components/SlideLayout.jsx'

const BESOINS = [
  {
    num: '01',
    title: 'API ANTHROPIC',
    items: [
      'Compte Anthropic — plan API (console.anthropic.com)',
      'Clé API sécurisée (stockée en variable d\'environnement AWS)',
      'Modèle : claude-sonnet-4 (rapport qualité/coût optimal)',
      'Suivi des tokens et du budget mensuel (CloudWatch)',
    ],
    color: '#E87722'
  },
  {
    num: '02',
    title: 'INTÉGRATION TECHNIQUE',
    items: [
      'SDK Anthropic Node.js (@anthropic-ai/sdk)',
      'Appels API côté serveur exclusivement (jamais frontend)',
      'Gestion du context window par session membre',
      'Rate limiting côté backend (éviter abus API)',
    ],
    color: '#1655C0'
  },
  {
    num: '03',
    title: 'SYSTEM PROMPTS CULTURELS',
    items: [
      'Corpus de référence Sawa (histoire, vocabulaire douala)',
      'Prompt identitaire Ngondo — ton, limites éditoriales',
      'Liste des contenus sacrés non diffusables (charte)',
      'Révision des prompts par les autorités traditionnelles',
    ],
    color: '#E87722'
  },
  {
    num: '04',
    title: 'PIPELINE RAG (ASSISTANT DIASPORA)',
    items: [
      'Base vectorielle — pgvector (PostgreSQL) ou Pinecone',
      'Embedding des fiches encyclopédiques (villages, personnalités)',
      'Chunking et indexation des archives transcrites',
      'Retrieval augmenté au moment de chaque question membre',
    ],
    color: '#1655C0'
  },
  {
    num: '05',
    title: 'CAS D\'USAGE EN PRODUCTION',
    items: [
      'Génération ébauches fiches encyclopédiques (Phase 1)',
      'Transcription + traduction douala/français/anglais',
      'Assistant diaspora — chatbot questions culturelles',
      'Modération automatique contributions membres',
      'Commentaires live culturels cérémonies Ngondo',
      'Aide rédactionnelle newsletter membres Contributeur+',
    ],
    color: '#E87722'
  },
  {
    num: '06',
    title: 'SUPERVISION & QUALITÉ',
    items: [
      'Relecteur culturel qualifié (locuteur douala)',
      'Aucun contenu Claude publié sans validation humaine',
      'Logging de chaque appel API (audit trail)',
      'Évaluation mensuelle qualité des réponses assistant',
    ],
    color: '#1655C0'
  },
]

export default function S5_Claude() {
  return (
    <SlideLayout bg="dark">
      <div style={{ position: 'absolute', inset: 0, padding: '5vh 6vw' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 24 }}>
          <div>
            <div className="eyebrow fade-up" style={{ color: '#E87722' }}>BESOINS — INTELLIGENCE ARTIFICIELLE</div>
            <h2 className="oswald fade-up" style={{
              fontSize: 'clamp(2rem, 3.5vw, 3.5rem)', color: '#fff',
              marginTop: 10, lineHeight: 1.1, animationDelay: '0.2s'
            }}>
              Intégrer<br /><span style={{ color: '#E87722' }}>Claude (Anthropic)</span>
            </h2>
          </div>
          <div className="fade-up" style={{
            animationDelay: '0.4s', textAlign: 'right',
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.22)', lineHeight: 1.9
          }}>API · RAG · Prompts<br />6 blocs · Supervision humaine</div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px 18px' }}>
          {BESOINS.map((bloc, i) => (
            <div key={bloc.num} className="fade-up" style={{
              padding: '13px 15px',
              background: 'rgba(255,255,255,0.03)',
              borderTop: `2px solid ${bloc.color}55`,
              animationDelay: `${0.3 + i * 0.1}s`
            }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', marginBottom: 10 }}>
                <span className="oswald" style={{
                  fontSize: '1.3rem', color: bloc.color, opacity: 0.2, lineHeight: 1, flexShrink: 0
                }}>{bloc.num}</span>
                <span className="oswald" style={{
                  fontSize: '0.8rem', color: bloc.color, letterSpacing: '0.07em', lineHeight: 1.3, paddingTop: 2
                }}>{bloc.title}</span>
              </div>
              {bloc.items.map((item, j) => (
                <div key={j} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', marginBottom: 7 }}>
                  <div style={{ width: 4, height: 4, borderRadius: '50%',
                    background: bloc.color, opacity: 0.4, marginTop: 5, flexShrink: 0 }} />
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.45 }}>{item}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="fade-up" style={{
          marginTop: 16, padding: '11px 18px',
          background: 'rgba(232,119,34,0.07)', border: '1px solid rgba(232,119,34,0.2)',
          display: 'flex', alignItems: 'center', gap: 14, animationDelay: '1.2s'
        }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#E87722', flexShrink: 0 }} />
          <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: '0.68rem', letterSpacing: '0.16em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.32)' }}>
            Principe absolu : Claude génère, l'humain valide — aucun contenu sacré ne passe par l'IA sans contrôle
          </span>
        </div>
      </div>
    </SlideLayout>
  )
}

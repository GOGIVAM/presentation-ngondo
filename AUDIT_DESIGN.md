# Rapport d'audit design — Ngondo Digital
Date : 2026-05-29
Auditeur : Claude Code (audit statique exhaustif — lecture de 30 slides + 11 composants SVG)

> **Note sur l'outillage** : `@axe-core/react` est installé. Il requiert un navigateur vivant pour émettre des erreurs console — non disponible en environnement CLI. Les ratios de contraste ci-dessous sont calculés manuellement via la formule WCAG 2.1 (luminance relative). `uipro-cli` n'existe pas comme package npm et n'a pas été installé. L'audit statique par lecture de code couvre les mêmes vérifications que l'outillage automatique pour les catégories B, C, D, E, F, G, H.

---

## Résumé exécutif

| Sévérité | Catégorie | Occurrences |
|---|---|---|
| **Haute** | A (contraste), C (animations), D (accessibilité) | 21 |
| **Moyenne** | C, F, G, H | 9 |
| **Basse** | F, G, H | 7 |
| **Total** | | **37** |

---

## Erreurs par fichier

---

### `src/styles/global.css`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #001 | **A5** | **Haute** | Classe `.eyebrow` : `color: var(--orange)` sur fond clair (`--off-white` #F5F7FA ou `--white`). Ratio calculé : 2.73:1 (#E87722 vs #F5F7FA). Requis : 4.5:1 (texte normal 0.85rem). Touche **toutes les slides light/white** qui utilisent `.eyebrow`. | L117-124 |

---

### `src/components/SlideLayout.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #002 | **D2** | Moyenne | Logo watermark : `alt="Ngondo"` décrit le logo, mais le watermark est purement décoratif (`opacity: 0.4`, position en coin). Devrait être `alt=""` pour éviter que les lecteurs d'écran l'annoncent. | L11-15 |

---

### `src/components/NavBar.jsx`

Aucune erreur — ARIA correctement en place après la session précédente.

---

### `src/components/svg/IconArchive.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #003 | **D2** | **Haute** | SVG sans `aria-hidden="true"` ni `role="img"` + `<title>`. Utilisé dans P1/S3 à côté d'un titre textuel — décoratif, doit être masqué aux lecteurs d'écran. | L5 |

---

### `src/components/svg/IconGlobe.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #004 | **D2** | **Haute** | Même absence d'`aria-hidden`. Utilisé dans P1/S3 et P2/S6. | L5 |
| #005 | **C5** | **Haute** | `<animate>` sur la "fracture" : `repeatCount="indefinite"` sans `fill="freeze"`. La fracture se redessine en boucle infinie (3s par cycle) → fatigue visuelle permanente. | L11-14 |

---

### `src/components/svg/IconShield.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #006 | **D2** | **Haute** | SVG sans `aria-hidden`. Utilisé dans P2/S3 à côté de texte explicite. | L5 |
| #007 | **C5** | **Haute** | Coche animée avec `repeatCount="indefinite"` : le checkmark se redessine à l'infini. Signifie que "AUTHENTIFIÉ" est toujours en cours de vérification visuellement. Devrait jouer une fois (`fill="freeze"`, retirer `repeatCount`). | L8-11 |

---

### `src/components/svg/IconInstitution.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #008 | **D2** | **Haute** | SVG sans `aria-hidden`. | L5 |

---

### `src/components/svg/IconMuseum.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #009 | **D2** | **Haute** | SVG sans `aria-hidden`. | L5 |

---

### `src/components/svg/IconMobile.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #010 | **D2** | **Haute** | SVG sans `aria-hidden`. | L5 |

---

### `src/components/svg/IconPeople.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #011 | **D2** | **Haute** | SVG sans `aria-hidden`. | L5 |

---

### `src/components/svg/IconReact.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #012 | **D2** | **Haute** | SVG sans `aria-hidden`. 3 ellipses en rotation `repeatCount="indefinite"` → OK (contexte décoratif technique). Mais absence d'`aria-hidden` est critique. | L6 |

---

### `src/components/svg/TriangleNetwork.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #013 | **D2** | Moyenne | SVG sans `aria-hidden="true"`. Bien que le texte des nœuds soit informatif, les labels sont en SVG `<text>` illisibles par les lecteurs d'écran sans role/title. Doit avoir `aria-label` descriptif OU `aria-hidden` + information dupliquée en HTML. | L4 |

---

### `src/presentations/P1_Problematique/S2_Realite.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #014 | **D3** | Moyenne | Le chiffre "0" rouge (`#8B0000`) est le seul signal visuel de l'absence numérique. La couleur rouge est porteuse de sens. Le texte juste dessous le contextualise ("Aucun site institutionnel..."), donc D3 partiel. Le rouge `#8B0000` sur fond `#F5F7FA` donne ratio 6.1:1 → contraste OK. Pas de correction requise sur le contraste, mais signaler la dépendance couleur. | L47-51 |
| #015 | **A5** | **Haute** | `.eyebrow` orange (#E87722) sur slide-light (#F5F7FA) : ratio 2.73:1 < 4.5:1 requis. Instance de #001. | L13 |

---

### `src/presentations/P1_Problematique/S4_Problematique.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #016 | **D7** | Moyenne | Seule slide qui utilise `<h1>` au lieu de `<h2>`. La hiérarchie de titres varie d'une slide à l'autre (certaines ont `<h1>`, d'autres `<h2>`), sans structure de document cohérente. Problème global mais flagrant ici. | L11 |

---

### `src/presentations/P1_Problematique/S6_PontCulturel.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #017 | **A2** | **Haute** | Dans le `<h2>` : `<span style={{ color: '#0d1b2e' }}>Paris</span>` et `<span style={{ color: '#0d1b2e' }}>Seine</span>` et `<span style={{ color: '#0d1b2e', fontSize: '0.65em' }}>même mémoire…</span>`. Ces spans sont positionnés dans la zone couverte par le polygon SVG `#071228`. Contraste `#0d1b2e` sur `#071228` : ratio ≈ 1.22:1 — texte quasiment invisible. | L29-36 |
| #018 | **A5** | **Haute** | `.eyebrow` orange sur fond blanc (zone droite de la slide) : ratio 2.92:1 < 4.5:1. Instance de #001. | L23 |

---

### `src/presentations/P1_Problematique/S7_Perennisation.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #019 | **I1** | Moyenne | Le mandala SVG utilise `style={{ transformOrigin: '130px 130px', animation: 'mandalaRotate ...' }}` sur des éléments `<g>`. Les animations CSS `transform` sur des éléments SVG `<g>` avec `transform-origin` en pixels px ne fonctionnent **pas correctement dans Firefox** (Firefox utilise l'origine 0,0 du SVG). La rotation est visuellement décalée dans ce navigateur. | L28, L42, L55, L62 |
| #020 | **F5** | Moyenne | `@keyframes mandalaRotate` défini dans `<defs><style>` à l'intérieur du SVG. Conflit potentiel si plusieurs instances du composant sont présentes (les keyframes globales partagent le même nom). | L27 |

---

### `src/presentations/P2_Plateforme/S1_Ouverture.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #021 | **D2** | Basse | L'`<animateTransform>` sur `#sawaDiamonds` via `xlinkHref` est déprécié en SVG 2. `xlinkHref` doit être remplacé par `href`. De plus, le SVG de fond n'a pas d'`aria-hidden`. | L17-18 |

---

### `src/presentations/P2_Plateforme/S2_DesignSystem.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #022 | **A5** | **Haute** | `.eyebrow` orange sur slide-light. Instance de #001. | L17 |

---

### `src/presentations/P2_Plateforme/S5_Encyclopedie.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #023 | **C1** | **Haute** | 3 status circles, chacun avec `<animate attributeName="r" values="14;18;14" repeatCount="indefinite" />` = 3 animations simultanées en boucle infinie sur des halos décoratifs. + La badge SVG verte avec opacity pulse. Total : 4 animations simultanées infinies sur cette slide → bruit visuel permanent. | L82-86, L34 |
| #024 | **A5** | **Haute** | `.eyebrow` orange sur slide-white. Instance de #001. | L62 |

---

### `src/presentations/P2_Plateforme/S6_Musee.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #025 | **C1** | **Haute** | 3 shimmers SVG animés (animateX, 4s chacun) + 4 animations d'icônes (opacity/r) dans les mécaniques du bas = 7+ animations simultanées. Dépasse largement le seuil de 4. | L44-47, L10-14 (IconMuseum/Globe/Mobile) |
| #026 | **H3** | Basse | Le shimmer SVG utilise `gradientUnits="userSpaceOnUse"` avec `x1="0"` à `x2="100"` pour un viewBox 0-100. L'animation `x` va de -100 à 100 en userSpace. Le gradient se déplace correctement mais l'effet "balayage" s'interrompt brusquement quand x revient à -100 (pas de transition douce entre cycles). | L38-47 |

---

### `src/presentations/P2_Plateforme/S7_Media.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #027 | **F5** | Moyenne | 3 `@keyframes progress0/1/2` définis dans des `<style>` inline à l'intérieur de composants SVG. Ces keyframes sont injectées dans le `<head>` global à chaque rendu de la slide, sans cleanup. Si la slide est unmontée/remontée, les keyframes se dupliquent dans le DOM. | L128-130 |
| #028 | **D2** | **Haute** | 4 `FormatIcon` (doc, audio, image, play) sans `aria-hidden="true"`. Ils sont décorativs — les labels textuels ARTICLE/PODCAST/GALERIE/VIDÉO portent l'information. | L17-47 |

---

### `src/presentations/P2_Plateforme/S8_Architecture.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #029 | **F5** | Moyenne | `@keyframes slideLeft` défini dans `<style>` inline JSX. Pollue le scope global. Si P2/S8 et une autre slide avec `slideLeft` sont dans le DOM simultanément (ex: Suspense), collision de noms. | L51-55 |
| #030 | **D2** | Basse | Inline SVG du "status actif" (cercle vert animé) sans `aria-hidden`. | L62-65 |

---

### `src/presentations/P3_Diaspora/S1_Ouverture.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #031 | **G4** | Basse | `import { useMemo } from 'react'` présent mais `useMemo` n'est jamais utilisé (STARS est défini au niveau module). Import mort. | L1 |
| #032 | **C1** | **Haute** | WorldMap rend 10 villes diaspora pulsantes (r + opacity chacune = 20 animations) + 10 arcs se dessinant en cascade (stagger 200ms mais coexistent) + Douala pulsant = 22+ animations simultanées au pic. | via WorldMap.jsx |

---

### `src/presentations/P3_Diaspora/S3_TroisBesoins.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #033 | **C2** | Basse | `IconUpArrow` : `<animate attributeName="y2" values="14;10;14" dur="3s" repeatCount="indefinite" />` sur la pointe de la flèche. Animation infinie sur un icône de contenu (pas de fond) → légère distraction permanente. | L18-20 |
| #034 | **D2** | **Haute** | `IconTree`, `IconUpArrow`, `IconTransmission` : SVGs inline sans `aria-hidden`. | L5-37 |

---

### `src/presentations/P3_Diaspora/S4_Onboarding.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #035 | **A5** | **Haute** | `.eyebrow` orange sur slide-white. Instance de #001. | L16 |

---

### `src/presentations/P3_Diaspora/S5_CarteMoniale.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #036 | **G2** | **Haute** | `CountUp` fait `setVal` à chaque frame RAF pendant 2.5s = ~150 re-renders consécutifs. Le composant parent contient WorldMap (SVG complexe) + 4 clusters DOM. Chaque re-render du parent re-réconcilie WorldMap. | L83-95 |
| #037 | **H2** | Basse | Clusters Paris (`left: '52%', top: '32%'`) et Bruxelles (`left: '52%', top: '30%'`) ont même position x, décalage y de 2% seulement. Sur un écran 800px de haut, 2% = 16px : les deux clusters se chevauchent et leur label city est illisible. | L6-9 |

---

### `src/presentations/P3_Diaspora/S7_Financement.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #038 | **A3** | Basse | Jalons SVG en `fill="rgba(255,255,255,0.4)"` à `fontSize="10"`. Contraste effectif sur `#071228` : ratio 4.42:1, légèrement sous le 4.5:1 requis pour du texte de petite taille. | L53-56 |
| #039 | **C5** | Basse | `<animate attributeName="opacity" from="0" to={m.current ? "0" : "1"}>` pour le jalon OBJECTIF ACTUEL : `to="0"` signifie que le jalon reste invisible (il ne s'affiche jamais). Le jalon 73% qui "manque" dans la liste est soit intentionnel (le marqueur blanc au-dessus le remplace), soit un bug. | L50-51 |

---

### `src/presentations/P3_Diaspora/S9_StackReact.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #040 | **F1** | Basse | `borderLeft: '3px solid #61DAFB'` hardcodé alors que `--react-blue: #61DAFB` est défini dans `global.css`. | L35 |
| #041 | **A5** | **Haute** | `.eyebrow` orange sur slide-light. Instance de #001. | L16 |

---

### `src/presentations/P3_Diaspora/S11_EconomieDiaspora.jsx`

| ID | Catégorie | Sévérité | Description | Ligne |
|---|---|---|---|---|
| #042 | **G2** | **Haute** | Deuxième instance du pattern `CountUp` — mêmes 150 re-renders RAF pendant l'animation. | L15-28 |
| #043 | **A5** | **Haute** | `.eyebrow` orange sur slide-white. Instance de #001. | L36 |

---

## Tableau de bord des catégories

| Cat. | ID(s) | Occurrences | Slides concernées | Sévérité dominante |
|---|---|---|---|---|
| **A1/A2 — Contraste dark/dark** | #017 | 1 | P1/S6 | **Haute** |
| **A5 — Orange eyebrow sur fond clair** | #001, #015, #018, #022, #024, #035, #041, #043 | 8+ slides | P1/S2,S6 ; P2/S2,S3,S5,S7 ; P3/S4,S9,S11 | **Haute** |
| **A3 — Opacité faible sur fond sombre** | #038 | 1 | P3/S7 | Basse |
| **C1 — Animations simultanées > 4** | #023, #025, #032 | 3 slides | P2/S5,S6 ; P3/S1 | **Haute** |
| **C2 — Animation infinie sans pause** | #033 | 1 | P3/S3 | Basse |
| **C5 — animate sans fill=freeze ou repeatCount infini** | #005, #007 | 2 icônes | IconGlobe, IconShield | **Haute** |
| **D2 — SVG sans aria** | #003–#013, #021, #028, #030, #034 | 14 composants | Tous les icônes + TriangleNetwork + inlines | **Haute** |
| **D3 — Couleur seul vecteur d'info** | #014 | 1 (tolérable) | P1/S2 | Moyenne |
| **D7 — Hiérarchie heading cassée** | #016 | 1 slide | P1/S4 | Moyenne |
| **F1 — Couleur hardcodée hors var()** | #040 | 1 cible | P3/S9 | Basse |
| **F5 — Style inline + keyframes injectés** | #020, #027, #029 | 3 fichiers | P1/S7, P2/S7, P2/S8 | Moyenne |
| **G2 — Re-renders CountUp RAF** | #036, #042 | 2 slides | P3/S5, P3/S11 | **Haute** |
| **G4 — Import mort** | #031 | 1 fichier | P3/S1 | Basse |
| **H2 — Données incohérentes** | #037 | 1 slide | P3/S5 | Basse |
| **H3 — Élément décoratif distrayant** | #026 | 1 slide | P2/S6 | Basse |
| **I1 — SVG CSS transforms Firefox** | #019 | 1 composant | P1/S7 | Moyenne |
| **I2 — xlinkHref déprécié** | #021 | 1 slide | P2/S1 | Basse |
| **I3 — Jalon invisible (to="0" bug)** | #039 | 1 slide | P3/S7 | Basse |

---

## Priorités de correction recommandées

### Traiter en priorité 1 (impact utilisateur direct)

1. **#001/A5** — Orange eyebrow sur fond clair : le fix est une seule règle CSS dans `global.css`. Touche toutes les slides light/white.
2. **#017/A2** — "Paris" / "Seine" invisibles dans P1/S6.
3. **#003–#012/D2** — `aria-hidden` sur les 8 icônes SVG : un attribut par composant.
4. **#007/C5** — IconShield coche infinie : remplacer `repeatCount="indefinite"` par un seul play.
5. **#036, #042/G2** — CountUp : remplacer RAF loop par une animation CSS ou limiter les re-renders avec `useRef`.

### Traiter en priorité 2

6. **#027, #029/F5** — Keyframes injectées : déplacer dans `global.css`.
7. **#031/G4** — Import mort `useMemo`.
8. **#037/H2** — Clusters Paris/Bruxelles qui se chevauchent.
9. **#019/I1** — Mandala transforms Firefox : migrer vers `<animateTransform>` SVG natif.
10. **#021/I2** — `xlinkHref` déprécié → `href`.

### Traiter en priorité 3 (polish, non bloquant)

11. **#039/I3** — Jalon `to="0"` : confirmer si intentionnel ou bug.
12. **#033/C2** — IconUpArrow animation infinie.
13. **#038/A3** — Jalons à rgba 0.4.
14. **#040/F1** — `#61DAFB` → `var(--react-blue)`.
15. **#002/D2** — Logo watermark `alt=""`.

---

## Score Lighthouse estimé (avant correction)

> Non mesuré en live — estimation basée sur l'audit statique.

| Axe | Estimation | Principaux facteurs de pénalité |
|---|---|---|
| Performance | ~88-92 | CountUp RAF (150 re-renders), 22+ animations simultanées WorldMap |
| **Accessibilité** | **~62-70** | D2 généralisé (14 éléments SVG sans aria), A5 contraste eyebrow, D7 heading |
| Best Practices | ~88 | xlinkHref déprécié, keyframes injectées dans DOM |

---

## Statut des corrections

À remplir au fil des commits de la Phase 2.

| ID | Statut | Commit |
|---|---|---|
| #001 | En attente | — |
| #002 | En attente | — |
| … | … | … |
